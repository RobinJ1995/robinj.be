import {useSyncExternalStore} from 'react';

// The CV and the website it's on come in these; the desktop, terminal and editor
// around them stay in English.
export const LANGUAGES = Object.freeze(['en', 'nl']);
export const DEFAULT_LANGUAGE = 'en';
const STORAGE_KEY = 'language';

// The first of the device's languages we have, as index.html works it out.
export const deviceLanguage = () => {
	const preferred = (typeof navigator !== 'undefined' && (navigator.languages?.length ? navigator.languages : [navigator.language])) || [];
	for (const tag of preferred) {
		const code = String(tag).slice(0, 2).toLowerCase();
		if (LANGUAGES.includes(code)) {
			return code;
		}
	}

	return DEFAULT_LANGUAGE;
};

// Like the theme, the language is on <html data-language>, set before first paint by
// index.html; English is the absence of one. Localised content carries its own
// language in data-localised, so App.scss can hide what's still in the other one.
const current = () => {
	const language = typeof document !== 'undefined' ? document.documentElement.dataset.language : undefined;

	return LANGUAGES.includes(language) ? language : DEFAULT_LANGUAGE;
};

const listeners = new Set();
const subscribe = listener => {
	listeners.add(listener);

	return () => listeners.delete(listener);
};

// Remembered, unless it's the device's own: then it follows the device again.
export const setLanguage = next => {
	if (!LANGUAGES.includes(next)) {
		return;
	}

	const root = document.documentElement;
	if (next === DEFAULT_LANGUAGE) {
		delete root.dataset.language;
	} else {
		root.dataset.language = next;
	}

	try {
		if (next === deviceLanguage()) {
			localStorage.removeItem(STORAGE_KEY);
		} else {
			localStorage.setItem(STORAGE_KEY, next);
		}
	} catch {
		/* Storage blocked: the choice lasts until the page is closed. */
	}

	listeners.forEach(listener => listener());
};

// The prerendered pages are in English, so hydration starts there and React moves
// on to the chosen language straight after.
export const useLanguage = () => useSyncExternalStore(subscribe, current, () => DEFAULT_LANGUAGE);
