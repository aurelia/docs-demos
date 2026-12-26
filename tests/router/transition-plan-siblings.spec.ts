import { expect, test } from '../demo';

// The URL of 2.0 has only the route of the first viewport, and a development build warns about it. RC.2 writes both.
test.use({ allow: /AUR3407|AUR3411/ });

test('the links create ce1 again and keep ce2, whose hooks run', async ({ page }) => {
  const viewports = page.locator('au-viewport');
  await page.getByRole('link', { name: 'ce1/1 and ce2/1' }).click();
  await expect(viewports).toHaveText(['ce1 1 1', 'ce2 1 1']);
  await page.getByRole('link', { name: 'ce1/2 and ce2/2' }).click();
  await expect(viewports).toHaveText(['ce1 2 2', 'ce2 1 2']);
  await page.getByRole('link', { name: 'ce1/1 and ce2/1' }).click();
  await expect(viewports).toHaveText(['ce1 3 3', 'ce2 1 3']);
});
