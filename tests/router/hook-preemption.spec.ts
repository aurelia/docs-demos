import { expect, test } from '../demo';

test('once hook1 returns false, hook2 does not run and the page stays', async ({ page }) => {
  const log = page.getByText(/\[DBG hook/);
  await page.getByRole('link', { name: 'c1/42' }).click();
  await expect(page.locator('au-viewport')).toHaveText('c1 42');
  await expect(log).toHaveText([
    /\[DBG hook1\] canLoad 'c1\/42'$/,
    /\[DBG hook2\] canLoad 'c1\/42'$/,
    /\[DBG hook1\] loading 'c1\/42'$/,
    /\[DBG hook2\] loading 'c1\/42'$/,
  ]);

  await page.getByRole('button', { name: 'Clear the log' }).click();
  await page.getByRole('link', { name: 'c1/43' }).click();
  await expect(log).toHaveText([
    /\[DBG hook1\] canUnload 'c1\/42'$/,
    /\[DBG hook2\] canUnload 'c1\/42'$/,
    /\[DBG hook1\] canLoad 'c1\/43'$/,
  ]);
  await expect(page.locator('au-viewport')).toHaveText('c1 42');
  await expect(page).toHaveURL(/\/c1\/42$/);
});

test('hook1 allows c2 with an odd id only', async ({ page }) => {
  await page.getByRole('link', { name: 'c2/43' }).click();
  await expect(page.locator('au-viewport')).toHaveText('c2 43');
  await page.getByRole('link', { name: 'c2/42' }).click();
  await expect(page.getByText(/\[DBG hook1\] canLoad 'c2\/42'$/)).toBeVisible();
  await expect(page.locator('au-viewport')).toHaveText('c2 43');
});
