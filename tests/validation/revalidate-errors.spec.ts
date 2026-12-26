import { expect, test } from '../demo';

test('checks the errors that are there, without looking for new ones', async ({ page }) => {
  const error = page.locator('validation-container span');
  const validate = page.getByRole('button', { name: 'Validate', exact: true });
  const revalidate = page.getByRole('button', { name: 'Revalidate the errors' });

  await validate.click();
  await expect(error).toHaveText('Age is required.');

  await page.getByPlaceholder('Age').fill('41');
  await revalidate.click();
  await expect(error).toHaveCount(0);

  await validate.click();
  await expect(error).toHaveText('Age must be at least 42.');
});
