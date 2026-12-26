import { expect, test } from '../demo';

// The router warns that the URL names only one of the routes of an array.
test.use({ allow: /AUR3407|AUR3411/ });

test('opens child routes, and a route of the parent with ../', async ({ page }) => {
  await page.getByRole('link', { name: 'gc12' }).click();
  await expect(page.locator('c-one gc-12')).toBeVisible();
  await page.getByRole('link', { name: '../c2' }).click();
  await expect(page.locator('c-two gc-21')).toBeVisible();
  await expect(page).toHaveURL(/\/c2(@vp1)?$/);
  await page.getByRole('link', { name: 'C1', exact: true }).click();
  await expect(page.locator('c-one')).toBeVisible();
  await expect(page.locator('c-two')).toHaveCount(0);
});

test('fills both viewports from one link', async ({ page }) => {
  const vp1 = page.locator('.content > div').first();
  const vp2 = page.locator('.content > div').last();

  await page.getByRole('link', { name: 'C1 and C2' }).click();
  await expect(vp1.locator('c-one')).toBeVisible();
  await expect(vp2.locator('c-two')).toBeVisible();

  await page.getByRole('link', { name: 'C1 in vp2 and C2 in vp1' }).click();
  await expect(vp1.locator('c-two')).toBeVisible();
  await expect(vp2.locator('c-one')).toBeVisible();
});
