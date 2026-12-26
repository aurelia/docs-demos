import { expect, test } from '../demo';

test('the same route id opens the route of the component that has the link', async ({ page }) => {
  await page.locator('c-one').getByRole('link', { name: 'gc12' }).click();
  await expect(page.locator('c-one gc-12')).toBeVisible();

  await page.getByRole('link', { name: 'c2', exact: true }).click();
  await expect(page.locator('c-two gc-21')).toBeVisible();
  await page.getByRole('link', { name: 'gc22' }).click();
  await expect(page.locator('c-two gc-22')).toBeVisible();
});

for (const name of ['Go to parent c2', 'Go to root c2', '../c2']) {
  test(`"${name}" leaves the component that has the link`, async ({ page }) => {
    await page.getByRole('link', { name, exact: true }).click();
    await expect(page.locator('c-two gc-21')).toBeVisible();
    await expect(page).toHaveURL('/c2');
  });
}
