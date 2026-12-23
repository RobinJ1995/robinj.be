import {describe, it, expect, vi, afterEach} from 'vitest';
import {renderHook, act} from '@testing-library/react';
import {deviceLanguage, setLanguage, useLanguage} from './language';

const memoryStorage = () => {
	const items = new Map();
	return {
		getItem: key => (items.has(key) ? items.get(key) : null),
		setItem: (key, value) => items.set(key, String(value)),
		removeItem: key => items.delete(key),
	};
};

const device = languages => vi.stubGlobal('navigator', {...navigator, languages});

afterEach(() => {
	vi.unstubAllGlobals();
	delete document.documentElement.dataset.language;
});

describe('deviceLanguage', () => {
	it.each([
		[['nl-BE', 'en'], 'nl'],
		[['fr-BE', 'nl-BE', 'en'], 'nl'],
		[['en-GB', 'nl'], 'en'],
		[['de-DE', 'fr'], 'en'],
		[['NL'], 'nl'],
		[[], 'en'],
	])('picks the first one we have of %j', (languages, expected) => {
		device(languages);
		expect(deviceLanguage()).toBe(expected);
	});
});

describe('setLanguage', () => {
	it('puts it on <html>, with English as the absence of one', () => {
		device(['en']);
		setLanguage('nl');
		expect(document.documentElement.dataset.language).toBe('nl');
		setLanguage('en');
		expect(document.documentElement.dataset.language).toBeUndefined();
	});

	it('remembers a choice other than the device\'s, and forgets the device\'s', () => {
		const storage = memoryStorage();
		vi.stubGlobal('localStorage', storage);
		device(['nl-BE']);

		setLanguage('en');
		expect(storage.getItem('language')).toBe('en');
		setLanguage('nl');
		expect(storage.getItem('language')).toBeNull();
	});

	it('ignores a language we don\'t have', () => {
		setLanguage('fr');
		expect(document.documentElement.dataset.language).toBeUndefined();
	});

	it('still switches when storage is blocked', () => {
		vi.stubGlobal('localStorage', {getItem() {}, setItem() {
			throw new Error('blocked');
		}, removeItem() {
			throw new Error('blocked');
		}});
		setLanguage('nl');
		expect(document.documentElement.dataset.language).toBe('nl');
	});
});

describe('useLanguage', () => {
	it('follows the choice', () => {
		const {result} = renderHook(() => useLanguage());
		expect(result.current).toBe('en');

		act(() => setLanguage('nl'));
		expect(result.current).toBe('nl');
	});
});
