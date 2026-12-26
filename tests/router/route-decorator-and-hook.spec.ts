import { expect, test } from '../demo';

test('combines the title of the decorator with the routes of the hook', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Welcome to Aurelia2 router!' })).toBeVisible();
  await expect(page.getByText('Title: Home | Aurelia2')).toBeVisible();

  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading', { name: 'Aurelia2 router is simple' })).toBeVisible();
  await expect(page).toHaveURL('/about');
  await expect(page).toHaveTitle('About | Aurelia2');
  await expect(page.getByText('Title: About | Aurelia2')).toBeVisible();
});
