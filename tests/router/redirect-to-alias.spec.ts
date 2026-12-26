import { expect, test } from '../demo';

test('redirects to each path of a route', async ({ page }) => {
  await page.getByRole('link', { name: 'bar' }).click();
  await expect(page.getByRole('heading', { name: 'The Aurelia router is simple' })).toBeVisible();
  await expect(page).toHaveURL('/about');

  await page.getByRole('link', { name: 'foo' }).click();
  await expect(page.getByRole('heading', { name: 'Welcome to the Aurelia router!' })).toBeVisible();
  await expect(page).toHaveURL('/home');

  await page.getByRole('link', { name: 'fizz' }).click();
  await expect(page.getByRole('heading', { name: 'The Aurelia router is simple' })).toBeVisible();
  await expect(page).toHaveURL('/about-us');
});
