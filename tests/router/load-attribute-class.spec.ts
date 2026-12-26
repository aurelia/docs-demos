import { expect, test } from '../demo';

test('each link opens the route of its class', async ({ page }) => {
  await page.getByRole('link', { name: 'C2 {p1: 2, p2: 3}', exact: true }).click();
  await expect(page).toHaveURL('/c2/2/foo/3');
  await expect(page.locator('c-two')).toHaveText('c2 p1: 2 p2: 3 p3: query:');

  await page.getByRole('link', { name: 'C2 {p1: 6, p2: 7, p3: 8}' }).click();
  await expect(page).toHaveURL('/c2/6/foo/7/bar/8');
  await expect(page.locator('c-two')).toHaveText('c2 p1: 6 p2: 7 p3: 8 query:');

  await page.getByRole('link', { name: `p4: 'awesome'` }).click();
  await expect(page).toHaveURL('/c2/9/foo/10/bar/11?p4=awesome&p5=possum');

  await page.getByRole('link', { name: 'C1' }).click();
  await expect(page.locator('c-one')).toBeVisible();
});
