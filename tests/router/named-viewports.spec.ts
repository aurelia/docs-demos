import { expect, test } from '../demo';

// The page explains what the URL leaves out.
test.use({ allow: /AUR3407|AUR3411/ });

test('loads the list and a product, or only the product, into the named viewports', async ({ page }) => {
  const list = page.locator('au-viewport').first();
  const details = page.locator('au-viewport').last();
  await expect(list).toBeEmpty();
  await expect(details).toBeEmpty();

  await page.getByText('Load products and details/1').click();
  await expect(list).toContainText('Fetched 3 products');
  await expect(details).toContainText('Price: 35');

  await page.getByLabel('Product (1 to 3)').fill('3');
  await page.getByText('Load details/3').click();
  await expect(details).toContainText('Price: 79');
  await expect(list).toBeEmpty();
});
