import { expect, test } from '../demo';

test('opens the home page and the about page, with the path behind a #', async ({ page }) => {
  await expect(page.getByRole('heading')).toHaveText('Welcome to Aurelia2 router!');
  await expect(page).toHaveTitle('Home');

  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading')).toHaveText('Aurelia2 router is simple');
  await expect(page).toHaveTitle('About');
  await expect(page).toHaveURL('/#/about');

  await page.getByRole('link', { name: 'Home' }).click();
  await expect(page.getByRole('heading')).toHaveText('Welcome to Aurelia2 router!');
  await expect(page).toHaveURL('/#/home');
});
