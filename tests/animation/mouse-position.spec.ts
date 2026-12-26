import { expect, test } from '../demo';

test('changes the color with the position of the mouse', async ({ page }) => {
  const area = page.locator('.interactive-area');

  await page.mouse.move(60, 100);
  await expect(page.getByText('X: 60, Y: 100')).toBeVisible();
  await expect(area).toHaveCSS('background-color', 'rgb(184, 92, 46)'); // hsl(20, 60%, 45%)

  await page.mouse.move(360, 120);
  await expect(page.getByText('X: 360, Y: 120')).toBeVisible();
  await expect(area).toHaveCSS('background-color', 'rgb(46, 184, 46)'); // hsl(120, 60%, 45%)
});
