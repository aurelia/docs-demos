import { expect, test } from '../demo';

test('applies the custom rule and the built-in rules from the data', async ({ page }) => {
  const errors = page.locator('validation-container span');
  const enterAge = async (age: string) => {
    await page.getByPlaceholder('Age').fill(age);
    await page.getByPlaceholder('Age').blur();
  };

  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(errors).toHaveText(['Name is required.', 'Age is required.']);

  await page.getByPlaceholder('Name').fill('foo1');
  await enterAge('42.5');
  await expect(errors).toHaveText(['Age must be a whole number and at least 42.']);

  await enterAge('42');
  await expect(errors).toHaveCount(0);

  await enterAge('41');
  await expect(errors).toHaveText(['Age must be a whole number and at least 42.']);
});
