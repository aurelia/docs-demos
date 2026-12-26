import { expect, test } from '../demo';

test('all rules of a kind use the messages from main.ts', async ({ page }) => {
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Name is non-optional.')).toBeVisible();
  await expect(page.getByText('Age is non-optional.')).toBeVisible();

  await page.getByLabel('Age').fill('41');
  await page.getByLabel('Age').blur();
  await expect(page.getByText('Age should be between or equal to 42 and 84.')).toBeVisible();
  await expect(page.getByText('Age is non-optional.')).toBeHidden();
});
