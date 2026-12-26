import { expect, test } from '../demo';

test('a link to another URL creates the component again, and a link to the open one keeps it', async ({ page }) => {
  const viewport = page.locator('au-viewport');
  const one = page.getByRole('link', { name: 'ce-one', exact: true });
  const oneWithId = page.getByRole('link', { name: 'ce-one/1' });
  await expect(viewport).toHaveText('ce1 1 1');
  await one.click();
  await page.waitForTimeout(300);
  await expect(viewport).toHaveText('ce1 1 1');

  await oneWithId.click();
  await expect(viewport).toHaveText('ce1 2 2');
  await oneWithId.click();
  await page.waitForTimeout(300);
  await expect(viewport).toHaveText('ce1 2 2');

  await one.click();
  await expect(viewport).toHaveText('ce1 3 3');
});
