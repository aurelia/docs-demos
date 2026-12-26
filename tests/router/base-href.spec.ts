import { expect, test } from '../demo';

test('the links and the URL start with the base URL', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Home' })).toHaveAttribute('href', /\/app\/home$/);
  await expect(page.getByRole('link', { name: 'About' })).toHaveAttribute('href', /\/app\/about$/);

  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading')).toHaveText('About');
  await expect(page).toHaveURL(/:\d+\/app\/about$/);
  await expect(page.getByText('The path of the URL: /app/about')).toBeVisible();

  await page.getByRole('link', { name: 'Home' }).click();
  await expect(page).toHaveURL(/:\d+\/app\/home$/);
});

test('a URL with the base URL opens its page', async ({ page }) => {
  await page.goto('/app/about');
  await expect(page.getByRole('heading')).toHaveText('About');
});
