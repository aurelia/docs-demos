import { expect, test } from '../demo';

test('shows the list once, and nothing next to it', async ({ page }) => {
  await expect(page.getByText('Fetched 3 products')).toHaveCount(1);
  await expect(page.locator('au-viewport').first()).toContainText('Fetched 3 products');
  await expect(page.locator('au-viewport').last()).toBeEmpty();
});

test('shows a product next to the list, also after a reload', async ({ page }) => {
  await page.getByRole('link', { name: 'Notebook' }).click();
  await expect(page.locator('au-viewport').last()).toContainText('Price: 9');
  await expect(page.locator('au-viewport').first()).toContainText('Fetched 3 products');
  await expect(page).toHaveURL(/\/details\/2/);

  await page.reload();
  await expect(page.locator('au-viewport').last()).toContainText('Price: 9');
  await expect(page.locator('au-viewport').first()).toContainText('Fetched 3 products');

  await page.getByRole('link', { name: 'Products' }).click();
  await expect(page.locator('au-viewport').last()).toBeEmpty();
});

test('opens the address of a product', async ({ page }) => {
  await page.goto('/details/3');
  await expect(page.locator('au-viewport').last()).toContainText('Price: 79');
  await expect(page.locator('au-viewport').first()).toContainText('Fetched 3 products');
});
