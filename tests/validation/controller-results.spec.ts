import { expect, test } from '../demo';

test('lists the errors, and only the errors', async ({ page }) => {
  const list = page.getByRole('listitem');
  await expect(list).toHaveCount(0);

  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(list).toHaveText(['Name is required.', 'Age is required.']);

  await page.getByPlaceholder('Name').fill('Ada');
  await page.getByPlaceholder('Age').focus();
  await expect(list).toHaveText(['Age is required.']);
});
