import { expect, test } from '../demo';

test('shows the product with the id in the URL', async ({ page }) => {
  await page.getByRole('link', { name: 'Notebook' }).click();
  await expect(page.getByRole('heading', { name: 'Notebook' })).toBeVisible();
  await expect(page).toHaveURL('/product/2');
});

test('shows a random product without an id', async ({ page }) => {
  await page.evaluate(() => { Math.random = () => 0.9; });
  await page.getByRole('link', { name: 'Random product' }).click();
  await expect(page.getByRole('heading', { name: 'Backpack' })).toBeVisible();
  await expect(page).toHaveURL('/product');

  await page.getByRole('link', { name: 'Products' }).click();
  await page.evaluate(() => { Math.random = () => 0.1; });
  await page.getByRole('link', { name: 'Random product' }).click();
  await expect(page.getByRole('heading', { name: 'Desk lamp' })).toBeVisible();
});
