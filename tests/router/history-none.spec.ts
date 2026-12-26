import { expect, test } from '../demo';

test('the pages change, and the history and the URL stay as they are', async ({ page }) => {
  const length = await page.evaluate(() => history.length);
  await expect(page.getByText(`#1 - len: ${length} - state: null`)).toBeVisible();

  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading')).toHaveText('About');
  await expect(page.getByText(`#2 - len: ${length} - state: null`)).toBeVisible();

  await page.getByRole('link', { name: 'Home' }).click();
  await expect(page.getByRole('heading')).toHaveText('Home');
  await expect(page.getByText(`#3 - len: ${length} - state: null`)).toBeVisible();
  await expect(page).toHaveURL(/:\d+\/$/);
});
