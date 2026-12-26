import { expect, test } from '../demo';

test('shows a product only if the id is a number', async ({ page }) => {
  await page.getByRole('link', { name: 'product/123' }).click();
  await expect(page.getByRole('heading', { name: 'Product 123' })).toBeVisible();
  await expect(page).toHaveURL('/product/123');

  await page.getByRole('link', { name: 'product/abc' }).click();
  await expect(page.getByRole('heading', { name: 'No route matches this path' })).toBeVisible();

  await page.goto('/product/123abc');
  await expect(page.getByRole('heading', { name: 'No route matches this path' })).toBeVisible();
});
