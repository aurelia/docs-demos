import { expect, test } from '../demo';

test('accepts the form only when the name and the age are valid', async ({ page }) => {
  const errors = page.getByRole('listitem');
  const submit = page.getByRole('button', { name: 'Submit' });

  await submit.click();
  await expect(errors).toHaveText(['Name is required.', 'Age is required.']);

  await page.getByPlaceholder('Name').fill('Ada');
  await page.getByPlaceholder('Age').fill('36');
  await submit.click();
  await expect(errors).toHaveText(['Age must be at least 42.']);
  await expect(page.getByText('Ada is valid.')).toHaveCount(0);

  await page.getByPlaceholder('Age').fill('42');
  await submit.click();
  await expect(page.getByText('Ada is valid.')).toBeVisible();
  await expect(errors).toHaveCount(0);
});
