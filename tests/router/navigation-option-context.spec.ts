import { expect, test } from '../demo';

for (const [link, component, child, sibling] of [
  ['c1 (controller)', 'c-one', '12', 'c2'],
  ['c2/42 (IRouteContext)', 'c-two', '22', 'c1'],
  ['c3 (view model instance)', 'c-three', '32', 'c4'],
  ['c4 (HTML element)', 'c-four', '42', 'c1'],
]) {
  test(`${link}: opens a child route with the context, and a route of the root without it`, async ({ page }) => {
    await page.getByRole('link', { name: link }).click();
    await page.getByRole('button', { name: `Go to gc${child}` }).click();
    await expect(page.locator(`${component} gc-${child}`)).toBeVisible();

    await page.getByRole('button', { name: `Go to ${sibling}` }).click();
    await expect(page.locator(component)).toHaveCount(0);
    await expect(page).toHaveURL(new RegExp(`/${sibling}$`));
  });
}
