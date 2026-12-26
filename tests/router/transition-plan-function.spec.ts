import { expect, test } from '../demo';

test('the links keep the component and run its hooks each time', async ({ page }) => {
  const viewport = page.locator('au-viewport');
  await expect(viewport).toHaveText('ce1 1 1');
  await page.getByRole('link', { name: 'ce-one/1' }).click();
  await expect(viewport).toHaveText('ce1 1 2');
  await page.getByRole('link', { name: 'ce-one', exact: true }).click();
  await expect(viewport).toHaveText('ce1 1 3');
  await page.getByRole('link', { name: 'ce-one/1' }).click();
  await expect(viewport).toHaveText('ce1 1 4');
});
