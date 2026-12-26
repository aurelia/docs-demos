import { expect, test } from '../demo';

// The router warns that the URL names only one of the routes of an array.
test.use({ allow: /AUR3407/ });

for (const form of ['Classes', 'Definitions', 'Functions', 'Imports']) {
  test(`${form}: opens one component, and two side by side`, async ({ page }) => {
    const vp1 = page.locator('.content > div').first();
    const vp2 = page.locator('.content > div').last();
    const buttons = page.locator('p', { hasText: form });
    await expect(page.locator('c-one, c-two')).toHaveCount(0);

    await buttons.getByRole('button', { name: 'ChildOne', exact: true }).click();
    await expect(vp1.locator('c-one')).toBeVisible();
    await expect(page.locator('c-two')).toHaveCount(0);

    await buttons.getByRole('button', { name: 'ChildOne and ChildTwo' }).click();
    await expect(vp1.locator('c-one')).toBeVisible();
    await expect(vp2.locator('c-two')).toBeVisible();
  });
}

test('opens a child route in each form', async ({ page }) => {
  await page.locator('p', { hasText: 'Classes' }).getByRole('button', { name: 'ChildOne', exact: true }).click();
  for (const [name, element] of [
    ['GrandChildOneTwo (class)', 'gc-12'],
    ['GrandChildOneOne (definition)', 'gc-11'],
    ['GrandChildOneTwo (function)', 'gc-12'],
    ['GrandChildOneOne (promise)', 'gc-11'],
  ]) {
    await page.getByRole('button', { name }).click();
    await expect(page.locator(`c-one ${element}`)).toBeVisible();
  }
});
