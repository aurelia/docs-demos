import { expect, test } from '../demo';

test('a path starts at the root for IRouter, and at the component for IContextRouter', async ({ page }) => {
  const button = (name: string) => page.getByRole('button', { name, exact: true });

  await button(`'/c2/42'`).click();
  await expect(page.locator('c-two')).toContainText('id: 42');
  await button(`'gc22'`).click();
  await expect(page.locator('c-two gc-22')).toBeVisible();
  await expect(page.locator('c-two')).toContainText('id: 42');

  await button(`'../c1'`).click();
  await expect(page.locator('c-one gc-11')).toBeVisible();
  await button(`'gc12'`).click();
  await expect(page.locator('c-one gc-12')).toBeVisible();
  await button(`'../c2'`).click();
  await expect(page.locator('c-two')).toContainText('id: NA');
  await button(`'/c1'`).click();
  await expect(page.locator('c-one')).toBeVisible();
  await expect(page.locator('c-two')).toHaveCount(0);
});

test.describe('an array', () => {
  // The router warns that the URL names only one of the routes.
  test.use({ allow: /AUR3407/ });

  test('fills both viewports', async ({ page }) => {
    const vp1 = page.locator('.content > div').first();
    const vp2 = page.locator('.content > div').last();

    await page.getByRole('button', { name: `['c1', 'c2/21']` }).click();
    await expect(vp1.locator('c-one')).toBeVisible();
    await expect(vp2.locator('c-two')).toContainText('id: 21');

    await page.getByRole('button', { name: `['c2/42', 'c1']` }).click();
    await expect(vp1.locator('c-two')).toContainText('id: 42');
    await expect(vp2.locator('c-one')).toBeVisible();

    await page.getByRole('button', { name: `['c1', 'c2']` }).click();
    await expect(vp1.locator('c-one')).toBeVisible();
    await expect(vp2.locator('c-two')).toContainText('id: NA');

    await page.getByRole('button', { name: 'c1 in vp2 and c2 in vp1' }).click();
    await expect(vp1.locator('c-two')).toBeVisible();
    await expect(vp2.locator('c-one')).toBeVisible();
  });
});
