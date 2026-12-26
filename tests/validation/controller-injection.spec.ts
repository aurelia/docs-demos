import { expect, test } from '../demo';

test('uses the controller of the parent in the child', async ({ page }) => {
  await expect(page.getByRole('listitem')).toHaveText([/^resolve\(IVal.*: true$/, /^resolve\(newInstanceOf.*: false$/]);

  const errors = page.locator('validation-container span');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(errors).toHaveText(['Name is required.', 'Age is required.']);

  await page.getByPlaceholder('Age').fill('42');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(errors).toHaveText(['Name is required.']);
});
