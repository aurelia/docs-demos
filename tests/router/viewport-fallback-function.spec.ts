import { expect, test } from '../demo';

test('lets the function choose the component for an unknown path', async ({ page }) => {
  const viewport = page.locator('au-viewport');
  await expect(viewport).toHaveText('a');

  await page.getByRole('link', { name: 'Foo' }).click();
  await expect(viewport).toHaveText('nf1');

  await page.getByRole('link', { name: 'Bar' }).click();
  await expect(viewport).toHaveText('nf2');

  await page.goto('/foo');
  await expect(viewport).toHaveText('nf1');
});
