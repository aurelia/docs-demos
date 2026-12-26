import { expect, test } from '../demo';

test('`unloading` of c2 runs when the user leaves it, and knows the next route', async ({ page }) => {
  const viewport = page.locator('au-viewport');
  const log = page.getByText(/^unloading for/);
  await page.getByRole('link', { name: 'c2/43' }).click();
  await expect(viewport).toHaveText('c2 43');
  await expect(log).toHaveCount(0);

  await page.getByRole('link', { name: 'c2/45' }).click();
  await expect(viewport).toHaveText('c2 45');
  await expect(log).toHaveText(['unloading for the next route: c2/45']);

  await page.getByRole('link', { name: 'c1/42' }).click();
  await expect(viewport).toHaveText('c1 42');
  await expect(log).toHaveText(['unloading for the next route: c2/45', 'unloading for the next route: c1/42']);

  await page.getByRole('link', { name: 'c2/43' }).click();
  await expect(viewport).toHaveText('c2 43');
  await expect(log).toHaveCount(2);
});
