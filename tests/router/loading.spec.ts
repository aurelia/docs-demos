import { expect, test } from '../demo';

test('`loading` of c1 gets the parameters and sets the title', async ({ page }) => {
  const viewport = page.locator('au-viewport');
  await page.getByRole('link', { name: 'c1/42' }).click();
  await expect(viewport).toHaveText('c1 loaded with id: 42');
  await expect(page).toHaveTitle('Child One | Aurelia');
  await expect(page.getByText('The title of the document: Child One | Aurelia')).toBeVisible();
  await page.getByRole('link', { name: 'c1/43' }).click();
  await expect(viewport).toHaveText('c1 loaded with id: 43');
});

test('`loading` of c2 runs only after `canLoad` allowed it', async ({ page }) => {
  const viewport = page.locator('au-viewport');
  await page.getByRole('link', { name: 'c2/42' }).click();
  await expect(viewport).toHaveText('c2 loaded with id: 42');
  await expect(page).toHaveTitle('C2 | Aurelia');
  await page.getByRole('link', { name: 'c2/43' }).click();
  await page.waitForTimeout(300);
  await expect(viewport).toHaveText('c2 loaded with id: 42');
  await expect(page).toHaveURL(/\/c2\/42$/);
});
