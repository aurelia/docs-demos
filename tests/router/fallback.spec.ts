import { expect, test } from '../demo';

test('shows NotFound for a path that is not configured', async ({ page }) => {
  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading', { name: 'The Aurelia router is simple' })).toBeVisible();

  await page.getByRole('link', { name: 'Foo' }).click();
  await expect(page.getByRole('heading', { name: 'does not exist' })).toBeVisible();
  await expect(page).toHaveTitle('Not found');

  await page.getByRole('link', { name: 'Go back to home' }).click();
  await expect(page.getByRole('heading', { name: 'Welcome to the Aurelia router!' })).toBeVisible();

  await page.goto('/some/path');
  await expect(page.getByRole('heading', { name: 'does not exist' })).toBeVisible();
});
