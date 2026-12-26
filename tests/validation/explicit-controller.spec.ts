import { expect, test } from '../demo';

test('validates each input with its own controller', async ({ page }) => {
  const errors = page.locator('validation-container span');

  await page.getByRole('button', { name: 'Validate with controller 1' }).click();
  await expect(errors).toHaveText(['Name is required.']);

  await page.getByRole('button', { name: 'Validate with controller 2' }).click();
  await expect(errors).toHaveText(['Name is required.', 'Age is required.']);

  await page.getByPlaceholder('Name').fill('Ada');
  await page.getByRole('button', { name: 'Validate with controller 1' }).click();
  await expect(errors).toHaveText(['Age is required.']);
});
