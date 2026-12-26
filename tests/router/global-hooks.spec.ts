import { expect, test } from '../demo';

// RC.2 warns about each empty path. 2.0 no longer does.
test.use({ allow: /AUR3176/ });

test('both hooks run for every component, in the order of their registration', async ({ page }) => {
  const log = page.getByText(/\[DBG hook/);
  await expect(log).toHaveText([
    /\[DBG hook1\] canLoad ''$/,
    /\[DBG hook2\] canLoad ''$/,
    /\[DBG hook1\] loading ''$/,
    /\[DBG hook2\] loading ''$/,
  ]);

  await page.getByRole('button', { name: 'Clear the log' }).click();
  await expect(log).toHaveCount(0);
  await page.getByRole('link', { name: 'c1/42' }).click();
  await expect(page.locator('au-viewport')).toHaveText('c1 42');
  await expect(log).toHaveText([
    /\[DBG hook1\] canUnload ''$/,
    /\[DBG hook2\] canUnload ''$/,
    /\[DBG hook1\] canLoad 'c1\/42'$/,
    /\[DBG hook2\] canLoad 'c1\/42'$/,
    /\[DBG hook1\] unloading ''$/,
    /\[DBG hook2\] unloading ''$/,
    /\[DBG hook1\] loading 'c1\/42'$/,
    /\[DBG hook2\] loading 'c1\/42'$/,
  ]);
});
