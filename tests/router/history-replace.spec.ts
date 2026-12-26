import { expect, test } from '../demo';

test('each navigation replaces the state, and the history gets no longer', async ({ page }) => {
  const length = await page.evaluate(() => history.length);
  await expect(page.getByText(`#1 - len: ${length} - state: {"au-nav-id":1}`)).toBeVisible();

  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByText(`#2 - len: ${length} - state: {"au-nav-id":2}`)).toBeVisible();
  await expect(page).toHaveURL(/\/about$/);

  await page.getByRole('link', { name: 'Home' }).click();
  await expect(page.getByText(`#3 - len: ${length} - state: {"au-nav-id":3}`)).toBeVisible();
  await expect(page).toHaveURL(/\/home$/);
});
