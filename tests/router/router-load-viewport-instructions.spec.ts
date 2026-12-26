import { expect, test } from '../demo';

test('opens a route by its route id, by its class, and from a component', async ({ page }) => {
  await page.getByRole('button', { name: 'c2', exact: true }).click();
  await expect(page.locator('c-two')).toContainText('id: NA');
  await page.getByRole('button', { name: 'Go to gc22' }).click();
  await expect(page.locator('c-two gc-22')).toBeVisible();

  await page.getByRole('button', { name: 'c1', exact: true }).click();
  await expect(page.locator('c-one gc-11')).toBeVisible();
  await expect(page.locator('c-two')).toHaveCount(0);
});

test.describe('sibling routes', () => {
  // The router warns that the URL names only one of the routes.
  test.use({ allow: /AUR3407/ });

  test('fill both viewports, with parameters and child routes', async ({ page }) => {
    const vp1 = page.locator('.content > div').first();
    const vp2 = page.locator('.content > div').last();

    await page.getByRole('button', { name: 'c1 and c2/42' }).click();
    await expect(vp1.locator('c-one')).toBeVisible();
    await expect(vp2.locator('c-two')).toContainText('id: 42');

    await page.getByRole('button', { name: 'c1/gc12 in vp2 and c2/21/gc22 in vp1' }).click();
    await expect(vp1.locator('c-two')).toContainText('id: 21');
    await expect(vp1.locator('gc-22')).toBeVisible();
    await expect(vp2.locator('c-one gc-12')).toBeVisible();
  });
});
