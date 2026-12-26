import { expect, test } from '../demo';

test('validates the person only while the controller has it', async ({ page }) => {
  const errors = page.getByRole('listitem');
  const submit = page.getByRole('button', { name: 'Submit' });

  await submit.click();
  await expect(errors).toHaveText(['City is required.']);

  await page.getByRole('button', { name: 'Add the person' }).click();
  await submit.click();
  await expect(errors).toHaveCount(3);
  await expect(page.getByText('Name is required.')).toBeVisible();
  await expect(page.getByText('Age is required.')).toBeVisible();

  await page.getByRole('button', { name: 'Remove the person' }).click();
  await expect(errors).toHaveText(['City is required.']);

  await page.getByPlaceholder('City').fill('London');
  await submit.click();
  await expect(errors).toHaveCount(0);
});
