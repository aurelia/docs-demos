import { expect, test } from '../demo';

test('loads About only if the case matches', async ({ page }) => {
  await page.getByRole('link', { name: 'AbOuT', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'The Aurelia router is simple' })).toBeVisible();
  await expect(page).toHaveURL('/AbOuT');

  await page.getByRole('link', { name: 'about', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'does not exist' })).toBeVisible();
});

test('the case does not matter for the other routes', async ({ page }) => {
  await page.goto('/HOME');
  await expect(page.getByRole('heading', { name: 'Welcome to the Aurelia router!' })).toBeVisible();
});
