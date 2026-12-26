import { expect, test } from '../demo';

test('without a tenant, the URLs start with /app', async ({ page }) => {
  await expect(page.locator('my-app')).toContainText('tenant: none');
  await expect(page.getByRole('link', { name: 'Home' })).toHaveAttribute('href', /:\d+\/app\/home$|^\/app\/home$/);
  await page.getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/:\d+\/app\/about$/);
});

test('the URLs start with the name of the tenant, for each tenant', async ({ page }) => {
  for (const tenant of ['foo', 'bar']) {
    await page.getByRole('link', { name: `Switch to tenant ${tenant}` }).click();
    await expect(page.locator('my-app')).toContainText(`tenant: ${tenant}`);
    await expect(page.getByRole('link', { name: 'Home' })).toHaveAttribute('href', new RegExp(`/${tenant}/app/home$`));
    await page.getByRole('link', { name: 'About' }).click();
    await expect(page.getByRole('heading')).toHaveText('About');
    await expect(page).toHaveURL(new RegExp(`/${tenant}/app/about$`));
  }
});

test('a page of a tenant stays open after a reload', async ({ page }) => {
  await page.goto('/foo/app/about');
  await expect(page.getByRole('heading')).toHaveText('About');
  await expect(page.getByRole('link', { name: 'Home' })).toHaveAttribute('href', /\/foo\/app\/home$/);
});

test('a tenant whose name starts with "app" is a tenant as well', async ({ page }) => {
  await page.goto('/apple/app');
  await expect(page.getByText('tenant: apple')).toBeVisible();
  await expect(page.getByRole('link', { name: 'About' })).toHaveAttribute('href', /\/apple\/app\/about$/);
});
