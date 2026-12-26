import { expect, test } from '../demo';

test('c1 opens with an even id only, and otherwise the page and the URL stay', async ({ page }) => {
  const viewport = page.locator('au-viewport');
  await page.getByRole('link', { name: 'c1/42' }).click();
  await expect(viewport).toHaveText('c1 42');

  for (const path of ['c1/43', 'c1/xy']) {
    await page.getByRole('link', { name: path }).click();
    await page.waitForTimeout(300);
    await expect(viewport).toHaveText('c1 42');
    await expect(page).toHaveURL(/\/c1\/42$/);
  }

  await page.getByRole('link', { name: 'c1/84' }).click();
  await expect(viewport).toHaveText('c1 84');
  await page.getByRole('link', { name: 'c2/43' }).click();
  await expect(viewport).toHaveText('c2 43');
});
