import { expect, test } from '../demo';

test('opens a child route with its path and a sibling with ../', async ({ page }) => {
  await expect(page.locator('gc-11')).toBeVisible();
  await page.getByRole('link', { name: 'gc12' }).click();
  await expect(page.locator('gc-12')).toBeVisible();
  await expect(page).toHaveURL('/gc12');

  await page.getByRole('link', { name: '../c2 (works)' }).click();
  await expect(page.locator('gc-21')).toBeVisible();
  await expect(page).toHaveURL('/c2');
  await page.getByRole('link', { name: 'gc22' }).click();
  await expect(page).toHaveURL('/c2/gc22');

  await page.getByRole('link', { name: '../c1 (works)' }).click();
  await expect(page.locator('gc-11')).toBeVisible();
});

test.describe('a path that only the root component has', () => {
  test.use({ allow: /AUR3410/ });
  test('shows the fallback inside the component that has the link', async ({ page }) => {
    await page.getByRole('link', { name: `c2 (doesn't work)` }).click();
    await expect(page.locator('c-one not-found')).toBeVisible();
  });
});
