import { expect, test } from '../demo';

test('the name uses the new message of the required rule, the age the default', async ({ page }) => {
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Name is required in foo bar.')).toBeVisible();
  await expect(page.getByText('Age is required.')).toBeVisible();
});

test('the key selects the message of the custom rule', async ({ page }) => {
  await page.getByLabel('Name (key1)').fill('John Doe');
  await page.getByLabel('Name (key1)').blur();
  await expect(page.getByText('Message1')).toBeVisible();
  await expect(page.getByText('Message2')).toBeHidden();

  await page.getByLabel('Name (key2)').fill('John Doe');
  await page.getByLabel('Name (key2)').blur();
  await expect(page.getByText('Message2')).toBeVisible();

  await page.getByLabel('Name (key2)').fill('Jane Doe');
  await page.getByLabel('Name (key2)').blur();
  await expect(page.getByText('Message2')).toBeHidden();
});
