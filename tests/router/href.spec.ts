import { expect, test } from '../demo';

test('opens each link without loading the document again, with and without a value for the parameter', async ({ page }) => {
  await expect(page.getByRole('heading')).toHaveText('Home');
  await page.evaluate(() => document.body.classList.add('same-document'));

  await page.getByRole('link', { name: 'About', exact: true }).click();
  await expect(page.getByRole('heading')).toHaveText('About');
  await expect(page.getByText('no id')).toBeVisible();
  await expect(page).toHaveURL('/about');

  await page.getByRole('link', { name: 'About/42' }).click();
  await expect(page.getByText('42', { exact: true })).toBeVisible();
  await expect(page).toHaveURL('/about/42');

  await page.getByRole('link', { name: 'Home' }).click();
  await expect(page.getByRole('heading')).toHaveText('Home');
  await expect(page).toHaveURL('/home');
  await expect(page.locator('body')).toHaveClass('same-document');
});
