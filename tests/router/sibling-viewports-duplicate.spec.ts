import { expect, test } from '../demo';

test('shows the list of products in both viewports', async ({ page }) => {
  const viewports = page.locator('au-viewport');
  await expect(viewports).toHaveCount(2);
  await expect(viewports.nth(0)).toContainText('Fetched 3 products');
  await expect(viewports.nth(1)).toContainText('Fetched 3 products');
});
