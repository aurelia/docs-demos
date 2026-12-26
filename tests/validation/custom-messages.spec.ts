import { expect, test } from '../demo';

test('each rule has its own message', async ({ page }) => {
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Enter the address line1 to continue.')).toBeVisible();
  await expect(page.getByText('The address line1 is too long.')).toBeHidden();

  await page.getByLabel('Address line1').fill('Main Street 1');
  await page.getByLabel('Address line1').blur();
  await expect(page.getByText('The address line1 is too long.')).toBeVisible();
  await expect(page.getByText('Enter the address line1 to continue.')).toBeHidden();
});

test('the templates insert the names, the value, the object, and the rule', async ({ page }) => {
  await page.getByLabel('Age').fill('41');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Enter the Address line2 as well as the Name.')).toBeVisible();
  await expect(page.getByText("Jane's Age 41 is not between 42 and 84.")).toBeVisible();

  await page.getByLabel('Name').fill('');
  await page.getByLabel('Name').blur();
  await expect(page.getByText('The property name is required.')).toBeVisible();
});
