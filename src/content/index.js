import {DEFAULT_LANGUAGE, LANGUAGES, useLanguage} from '../language';
import profile from './profile';
import work from './work';
import sideQuests from './side-quests';
import volunteering from './volunteering';
import education from './education';
import languages from './languages';
import strings from './strings';

const MONTHS = {
	en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
	nl: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
};

// YYYY-MM -> "Sep 2024" or "sep 2024"; no date is still going.
const month = (date, language) => {
	if (!date) {
		return strings[language].present;
	}
	const [year, number] = date.split('-').map(Number);

	return `${MONTHS[language][number - 1]} ${year}`;
};

// Text in more than one language is an object keyed by language, with English in it.
const isTranslated = value => value !== null && typeof value === 'object' && !Array.isArray(value)
	&& 'en' in value && Object.keys(value).every(key => LANGUAGES.includes(key));

export const localise = (value, language) => {
	if (Array.isArray(value)) {
		return value.map(item => localise(item, language));
	} else if (isTranslated(value)) {
		return value[language] ?? value[DEFAULT_LANGUAGE];
	} else if (value !== null && typeof value === 'object') {
		return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localise(item, language)]));
	}

	return value;
};

const dated = (entries, language) => localise(entries, language).map((entry, i) => ({
	...entry,
	start: month(entries[i].start, language),
	end: month(entries[i].end, language),
	current: !entries[i].end,
}));

const contentIn = language => Object.freeze({
	...localise(profile, language),
	work: dated(work, language),
	projects: localise(sideQuests, language),
	volunteering: dated(volunteering, language),
	education: dated(education, language),
	languages: localise(languages, language),
	language,
	ui: strings[language],
});

const BY_LANGUAGE = Object.freeze(Object.fromEntries(LANGUAGES.map(language => [language, contentIn(language)])));

// The content in a language; English for the terminal, which stays in English.
export const contentFor = language => BY_LANGUAGE[language] ?? BY_LANGUAGE[DEFAULT_LANGUAGE];
export const CONTENT = contentFor(DEFAULT_LANGUAGE);

// The content in the language chosen in the system menu.
export const useContent = () => contentFor(useLanguage());
