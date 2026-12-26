import { expect, test } from '../demo';

test('prefers the fallback of the viewport to that of the route configuration', async ({ page }) => {
  await page.getByRole('link', { name: 'Foo' }).click();
  await expect(page.getByText('Not found: the fallback of the route configuration')).toBeVisible();

  await page.getByRole('link', { name: 'Route and viewport' }).click();
  await page.getByRole('link', { name: 'Foo' }).click();
  await expect(page.getByText('Not found: the fallback of the viewport')).toBeVisible();
  await expect(page.getByText('Not found: the fallback of the route configuration')).toBeHidden();
});
