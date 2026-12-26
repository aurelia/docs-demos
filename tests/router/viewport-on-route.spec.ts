import { expect, test } from '../demo';

// The page explains that the URL names only one of the two routes.
test.use({ allow: /AUR3407|AUR3411/ });

test('loads each route into its viewport, in any order', async ({ page }) => {
  const list = page.locator('au-viewport').first();
  const details = page.locator('au-viewport').last();

  await page.getByText('products', { exact: true }).click();
  await expect(list).toContainText('Fetched 3 products');
  await expect(details).toBeEmpty();

  await page.getByText('products and details/3').click();
  await expect(list).toContainText('Fetched 3 products');
  await expect(details).toContainText('Price: 79');

  await page.getByText('details/2 and products').click();
  await expect(list).toContainText('Fetched 3 products');
  await expect(details).toContainText('Price: 9');
});

test('opens the address of a product in the second viewport', async ({ page }) => {
  await page.goto('/details/3');
  await expect(page.locator('au-viewport').last()).toContainText('Price: 79');
  await expect(page.locator('au-viewport').first()).toBeEmpty();
});
