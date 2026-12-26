import { expect, test } from '../demo';

test('shows the errors that the validator returns', async ({ page }) => {
  const message = page.getByText('Name is required.');
  await page.getByLabel('Name').focus();
  await page.getByLabel('Name').blur();
  await expect(message).toBeHidden();

  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(message).toBeVisible();

  await page.getByLabel('Name').fill('Jane Doe');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(message).toBeHidden();
});
