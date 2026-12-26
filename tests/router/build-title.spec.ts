import { expect, test } from '../demo';

test('the title has the separator of `buildTitle`, for each page', async ({ page }) => {
  await expect(page).toHaveTitle('Home - Aurelia');
  await expect(page.getByText('The title of the document: Home - Aurelia')).toBeVisible();

  await page.getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveTitle('About - Aurelia');
  await expect(page.getByText('The title of the document: About - Aurelia')).toBeVisible();

  await page.getByRole('link', { name: 'Home' }).click();
  await expect(page).toHaveTitle('Home - Aurelia');
});
