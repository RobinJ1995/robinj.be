import {describe, it, expect} from 'vitest';
import {LANGUAGES} from '../language';
import {CONTENT, contentFor, localise} from '.';
import profile from './profile';
import work from './work';
import sideQuests from './side-quests';
import volunteering from './volunteering';
import education from './education';
import languages from './languages';
import strings from './strings';
import {FILES, PORTFOLIO} from '../console/files';

// Every {en, …} in the content, with where it is.
const translations = (value, path = []) => {
	if (Array.isArray(value)) {
		return value.flatMap((item, i) => translations(item, [...path, i]));
	} else if (value && typeof value === 'object') {
		if ('en' in value) {
			return [[path.join('.'), value]];
		}
		return Object.entries(value).flatMap(([key, item]) => translations(item, [...path, key]));
	}
	return [];
};

// The shape of a value, without its words.
const shape = value => {
	if (Array.isArray(value)) {
		return value.map(shape);
	} else if (value && typeof value === 'object') {
		return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
	}
	return typeof value;
};

describe('the content', () => {
	const raw = {profile, work, sideQuests, volunteering, education, languages};

	it.each(translations(raw))('has %s in every language', (_, value) => {
		expect(Object.keys(value).sort()).toEqual([...LANGUAGES].sort());
		LANGUAGES.forEach(language => expect(value[language]).toEqual(expect.any(String)));
	});

	it('has the website\'s own words in every language, alike', () => {
		LANGUAGES.forEach(language => expect(shape(strings[language])).toEqual(shape(strings.en)));
	});

	it('picks a language, falling back to English', () => {
		expect(localise({a: {en: 'one', nl: 'een'}, b: ['x', {en: 'two', nl: 'twee'}]}, 'nl'))
			.toEqual({a: 'een', b: ['x', 'twee']});
		expect(localise({en: 'one'}, 'nl')).toBe('one');
		expect(contentFor('fr')).toBe(CONTENT);
	});

	it('writes dates the way each language does', () => {
		expect(CONTENT.work[0]).toMatchObject({start: 'Sep 2024', end: 'Sep 2026', current: false});
		expect(contentFor('nl').work[3]).toMatchObject({start: 'sep 2016', end: 'jul 2017'});
		expect(contentFor('nl').education[1]).toMatchObject({start: 'sep 2013', end: 'jun 2016'});
	});

	it('is in English by default, for the terminal', () => {
		expect(CONTENT.language).toBe('en');
		expect(FILES[`${PORTFOLIO}/cv.md`].text()).toContain('## Work Experience');
	});
});
