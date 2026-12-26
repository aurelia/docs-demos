import { expect, test } from '../demo';

test('validates the person with the rules from the data', async ({ page }) => {
  const errors = page.locator('ul').first().getByRole('listitem');
  const taggedErrors = page.locator('ul').last().getByRole('listitem');
  const submit = async (name: string, age: string) => {
    await page.getByPlaceholder('Name').fill(name);
    await page.getByPlaceholder('Age').fill(age);
    await page.getByRole('button', { name: 'Submit' }).click();
  };

  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(errors).toHaveText(['Name is required.', 'Age is required.']);
  await expect(taggedErrors).toHaveText(['Name is required.']);

  await submit('foo1', '43');
  await expect(errors).toHaveCount(0);
  await expect(taggedErrors).toHaveText(['Name is not correctly formatted.', 'Age must be at most 42.']);

  await submit('bar', '41');
  await expect(errors).toHaveText(['Name is not correctly formatted.', 'Age must be at least 42.']);
  await expect(taggedErrors).toHaveCount(0);
});
