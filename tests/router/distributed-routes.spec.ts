import { expect, test } from '../demo';

test('uses the path and the title that the component defines', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Welcome to Aurelia2 router!' })).toBeVisible();
  await expect(page.getByText('Title: Home')).toBeVisible();

  await page.getByRole('link', { name: 'Contact' }).click();
  await expect(page.getByRole('heading', { name: 'This component defines only its path, no title' })).toBeVisible();
  await expect(page).toHaveURL('/contact');
});

test('the parent overrides the path and the title of About', async ({ page }) => {
  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading', { name: 'Aurelia2 router is simple' })).toBeVisible();
  await expect(page).toHaveURL('/about-us');
  await expect(page).toHaveTitle('About us');
  await expect(page.getByText('Title: About us')).toBeVisible();
});
