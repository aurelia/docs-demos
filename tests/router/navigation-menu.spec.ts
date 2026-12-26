import { expect, test } from '../demo';

test('the menu has a link for each route, with its title and its first path that is not empty', async ({ page }) => {
  await expect(page.getByRole('link')).toHaveText(['Home', 'About']);
  await expect(page.getByRole('link', { name: 'Home' })).toHaveAttribute('href', /\/home$/);
  await expect(page.getByRole('link', { name: 'About' })).toHaveAttribute('href', /\/about$/);
});

test('the links of the menu open the pages', async ({ page }) => {
  await expect(page.getByRole('heading')).toHaveText('Home');
  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading')).toHaveText('About');
  await expect(page).toHaveURL(/\/about$/);
  await page.getByRole('link', { name: 'Home' }).click();
  await expect(page.getByRole('heading')).toHaveText('Home');
  await expect(page).toHaveURL(/\/home$/);
});
