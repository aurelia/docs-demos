import { expect, test } from '../demo';

test('each component runs only the hooks in its dependencies, in their order', async ({ page }) => {
  const log = page.getByText(/\[DBG hook/);
  await page.getByRole('link', { name: 'c2/43' }).click();
  await expect(page.locator('au-viewport')).toHaveText('c2 43');
  await page.getByRole('link', { name: 'c1/42' }).click();
  await expect(page.locator('au-viewport')).toHaveText('c1 42');
  await expect(log).toHaveText([
    /\[DBG hook2\] canLoad 'c2\/43'$/,
    /\[DBG hook2\] loading 'c2\/43'$/,
    /\[DBG hook2\] canUnload 'c2\/43'$/,
    /\[DBG hook1\] canLoad 'c1\/42'$/,
    /\[DBG hook3\] canLoad 'c1\/42'$/,
    /\[DBG hook2\] unloading 'c2\/43'$/,
    /\[DBG hook1\] loading 'c1\/42'$/,
    /\[DBG hook3\] loading 'c1\/42'$/,
  ]);
});
