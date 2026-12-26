import { expect, test } from '../demo';

test('shows a product next to the list', async ({ page }) => {
  await expect(page).toHaveURL('/products');
  await expect(page.getByText('Fetched 3 products')).toBeVisible();

  await page.getByRole('link', { name: 'Notebook' }).click();
  await expect(page.getByText('Price: 9')).toBeVisible();
  await expect(page.getByText('Fetched 3 products')).toBeVisible();
  await expect(page).toHaveURL('/products/2/details');

  await page.reload();
  await expect(page.getByText('Price: 9')).toBeVisible();
});
