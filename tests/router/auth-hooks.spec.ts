import { expect, test } from '../demo';

test('without a user, a protected page leads to the login page, and from there back to the page', async ({ page }) => {
  await expect(page.getByRole('heading')).toHaveText('Home');
  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading')).toHaveText('Log in');
  await expect(page).toHaveURL(/\/login\?return_url=about$/);

  await page.getByRole('button', { name: 'Log in as user' }).click();
  await expect(page.getByRole('heading')).toHaveText('About');
  await expect(page).toHaveURL(/\/about$/);
});

test('the query of the address is still there after the login', async ({ page }) => {
  await page.goto('/about?tab=team');
  await expect(page.getByRole('heading')).toHaveText('Log in');
  await page.getByRole('button', { name: 'Log in as user' }).click();
  await expect(page.getByRole('heading')).toHaveText('About');
  await expect(page).toHaveURL(/\/about\?tab=team$/);
});

test('a user without the claim gets the forbidden page, and the admin gets the restricted page', async ({ page }) => {
  await page.getByRole('link', { name: 'Restricted' }).click();
  await page.getByRole('button', { name: 'Log in as user' }).click();
  await expect(page.getByRole('heading')).toHaveText("You aren't allowed to open this page");
  await expect(page).toHaveURL(/\/forbidden$/);

  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(page.getByRole('heading')).toHaveText('Home');
  await page.getByRole('link', { name: 'Restricted' }).click();
  await page.getByRole('button', { name: 'Log in as admin' }).click();
  await expect(page.getByRole('heading')).toHaveText('Restricted');
});
