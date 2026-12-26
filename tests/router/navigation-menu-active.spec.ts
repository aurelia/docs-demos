import { expect, test } from '../demo';

test('the link of the open page is bold', async ({ page }) => {
  const home = page.getByRole('link', { name: 'Home' });
  const about = page.getByRole('link', { name: 'About' });
  await expect(home).toHaveCSS('font-weight', '700');
  await expect(about).toHaveCSS('font-weight', '400');

  await about.click();
  await expect(about).toHaveCSS('font-weight', '700');
  await expect(home).toHaveCSS('font-weight', '400');

  await page.goBack();
  await expect(home).toHaveCSS('font-weight', '700');
  await expect(about).toHaveCSS('font-weight', '400');
});
