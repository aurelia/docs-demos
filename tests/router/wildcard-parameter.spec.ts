import { expect, test } from '../demo';

test('shows the image only if the rest of the path is "image"', async ({ page }) => {
  await page.getByRole('link', { name: 'Desk lamp' }).click();
  await expect(page.getByText('Price: 35')).toBeVisible();
  await expect(page).toHaveURL('/product/1');
  await expect(page.getByText('💡')).toBeHidden();

  await page.getByRole('link', { name: 'Products' }).click();
  await page.getByRole('link', { name: 'with image' }).first().click();
  await expect(page.getByText('💡')).toBeVisible();
  await expect(page).toHaveURL('/product/1/image');

  await page.getByRole('link', { name: 'Products' }).click();
  await page.getByRole('link', { name: 'with another path' }).first().click();
  await expect(page.getByText('Price: 35')).toBeVisible();
  await expect(page).toHaveURL('/product/1/foo/bar');
  await expect(page.getByText('💡')).toBeHidden();
});
