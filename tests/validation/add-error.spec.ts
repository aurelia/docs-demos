import { expect, test } from '../demo';

test('keeps the added error when the errors are revalidated, until it is removed', async ({ page }) => {
  const errors = page.locator('ul').getByRole('listitem');
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();

  await click('Validate');
  await click('Add an error');
  await expect(errors).toHaveText(['Age is required.', 'Some critical error']);

  await page.getByPlaceholder('Age').fill('42');
  await click('Revalidate the errors');
  await expect(errors).toHaveText(['Some critical error']);

  await click('Remove the error');
  await expect(errors).toHaveCount(0);

  await click('Add an error');
  await expect(errors).toHaveText(['Some critical error']);
  await click('Validate');
  await expect(errors).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Add an error' })).toBeEnabled();
});
