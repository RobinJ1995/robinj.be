import {test, expect} from '@playwright/test';
import {visit, openTerminal, run} from './helpers';

const menu = page => page.getByRole('dialog', {name: 'System menu'});
const openMenu = page => page.getByRole('button', {name: 'System menu'}).click();
const website = page => page.locator('.dt-window[data-win="site"] .editorial');
const terminal = page => page.locator('.console .xterm-rows');

test.describe('on a Dutch device', () => {
	test.use({locale: 'nl-BE'});

	test('shows the CV in Dutch, never in English first', async ({page}) => {
		const shown = [];
		// Whatever's visible of the website as the page loads, until it's in Dutch.
		await page.exposeFunction('reportShown', text => shown.push(text));
		await page.addInitScript(() => {
			const report = () => {
				const site = document.querySelector('.editorial');
				if (site && getComputedStyle(site).visibility === 'visible') {
					window.reportShown(site.querySelector('h2')?.textContent ?? '');
				}
				if (site?.dataset.localised !== 'nl') {
					requestAnimationFrame(report);
				}
			};
			requestAnimationFrame(report);
		});

		await visit(page, '/cv');
		await expect(page.locator('html')).toHaveAttribute('data-language', 'nl');
		await expect(website(page)).toHaveAttribute('lang', 'nl');
		await expect(website(page).getByRole('heading', {name: 'Werkervaring'})).toBeVisible();
		await expect(page).toHaveTitle('CV • Robin Jacobs');
		expect(shown.filter(text => text === 'Work Experience')).toEqual([]);

		await openMenu(page);
		await expect(menu(page).getByRole('radio', {name: 'Nederlands'})).toHaveAttribute('aria-checked', 'true');
	});

	test('keeps the URLs, the desktop and the terminal in English', async ({page}) => {
		await visit(page, '/cv');
		await page.locator('.dt-window[data-win="site"]').getByRole('link', {name: 'Side quests'}).click();
		await expect(page).toHaveURL('/side-quests');
		await expect(page).toHaveTitle('Side quests • Robin Jacobs');

		await openTerminal(page);
		await run(page, 'grep "##" cv.md | head -1');
		await expect(terminal(page)).toContainText('## Work Experience');
	});
});

test.describe('on an English device', () => {
	test.use({locale: 'en-GB'});

	test('switches to Dutch, and remembers it across visits', async ({page}) => {
		await visit(page, '/contact');
		await expect(page.locator('html')).not.toHaveAttribute('data-language');
		await expect(website(page).getByRole('heading', {level: 1})).toHaveText('Where to find me.');

		await openMenu(page);
		await menu(page).getByRole('radio', {name: 'Nederlands'}).click();
		await expect(website(page).getByRole('heading', {level: 1})).toHaveText('Waar je me vindt.');
		await expect(page.locator('html')).toHaveAttribute('data-language', 'nl');

		await page.reload({waitUntil: 'domcontentloaded'});
		await expect(page.locator('html')).toHaveAttribute('data-language', 'nl');
		await expect(website(page).getByRole('heading', {level: 1})).toHaveText('Waar je me vindt.');

		// Back to the device's own: nothing left to remember.
		await openMenu(page);
		await menu(page).getByRole('radio', {name: 'English'}).click();
		await expect(website(page).getByRole('heading', {level: 1})).toHaveText('Where to find me.');
		expect(await page.evaluate(() => localStorage.getItem('language'))).toBeNull();
	});
});
