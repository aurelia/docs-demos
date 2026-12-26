import { expect, test } from '../demo';

test('each navigation adds an entry to the history', async ({ page }) => {
  const info = page.getByText(/^#\d+ - len: \d+ - state: /);
  const start = await page.evaluate(() => history.length);
  await expect(info).toContainText(`#1 - len: ${start} - state: {`);

  await page.getByRole('link', { name: 'About' }).click();
  await expect(info).toContainText(`#2 - len: ${start + 1} - state: {`);
  await page.getByRole('link', { name: 'Home' }).click();
  await expect(info).toContainText(`#3 - len: ${start + 2} - state: {`);
  await expect(page).toHaveURL(/\/home$/);
});

test('the Back button of the browser goes to the page before', async ({ page }) => {
  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading')).toHaveText('About');
  await page.goBack();
  await expect(page.getByRole('heading')).toHaveText('Home');
});
