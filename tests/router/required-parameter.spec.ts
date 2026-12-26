import { expect, test } from '../demo';

test('passes the id in the URL to the component', async ({ page }) => {
  await page.getByRole('link', { name: 'Product 1' }).click();
  await expect(page.getByText('The id is 1')).toBeVisible();
  await expect(page).toHaveURL('/products/1');

  await page.getByRole('link', { name: 'Product 2' }).click();
  await expect(page.getByText('The id is 2')).toBeVisible();

  await page.goto('/products/abc');
  await expect(page.getByText('The id is abc')).toBeVisible();
});
