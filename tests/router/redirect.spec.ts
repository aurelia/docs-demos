import { expect, test } from '../demo';

test('redirects the empty path to home', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Welcome to the Aurelia router!' })).toBeVisible();
  await expect(page).toHaveURL('/home');
});

test('redirects about-us to about', async ({ page }) => {
  await page.getByRole('link', { name: 'about-us', exact: true }).click();
  await expect(page.getByText('p1: none')).toBeVisible();
  await expect(page).toHaveURL('/about');
});

test('swaps the parameters', async ({ page }) => {
  await page.getByRole('link', { name: 'about-us/42/21' }).click();
  await expect(page.getByText('p1: 21')).toBeVisible();
  await expect(page.getByText('p2: 42')).toBeVisible();
  await expect(page).toHaveURL('/about/21/42');
});
