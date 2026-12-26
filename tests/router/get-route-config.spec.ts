import { expect, test } from '../demo';

test('loads the routes that getRouteConfig returns', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Welcome to the Aurelia router!' })).toBeVisible();
  await expect(page).toHaveTitle('Home');

  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading', { name: 'The Aurelia router is simple' })).toBeVisible();
  await expect(page).toHaveURL('/about');
  await expect(page).toHaveTitle('About');
});
