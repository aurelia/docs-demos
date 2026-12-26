import { expect, test } from '../demo';

test('the menu leaves out the route with `nav: false`', async ({ page }) => {
  await expect(page.locator('nav-bar').getByRole('link')).toHaveText(['Home', 'About']);
});

test('the route is still there and answers for a path that no route has', async ({ page }) => {
  await expect(page.getByRole('heading')).toHaveText('Home');
  await page.getByRole('link', { name: "Open a page that doesn't exist" }).click();
  await expect(page.getByRole('heading')).toHaveText("The page you are looking for doesn't exist");
  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading')).toHaveText('About');
});
