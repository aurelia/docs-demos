import { expect, test } from '../demo';

test('loads the components of the definitions', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Welcome to Aurelia2 router!' })).toBeVisible();
  await expect(page).toHaveTitle('Home');

  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading', { name: 'Aurelia2 router is simple' })).toBeVisible();
  await expect(page).toHaveTitle('About');
});
