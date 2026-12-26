import { expect, test } from '../demo';

test('adds the errors to the page and removes them again', async ({ page }) => {
  const name = page.getByText('Name is required.');
  const age = page.getByText('Age is required.');

  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(name).toBeVisible();
  await expect(page.locator('strong')).toHaveText('Age is required.');

  await page.getByPlaceholder('Name').fill('Ada');
  await page.getByPlaceholder('Age').focus();
  await expect(name).toHaveCount(0);
  await expect(age).toBeVisible();

  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(age).toHaveCount(0);
});
