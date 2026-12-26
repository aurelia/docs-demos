import { expect, test } from '../demo';

test('shows each error below the inputs that the attribute contains', async ({ page }) => {
  const errorsNear = (placeholder: string) => page.locator('form > div', { has: page.getByPlaceholder(placeholder) }).locator('span');

  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(errorsNear('Name')).toHaveText(['Name is required.']);
  await expect(errorsNear('Age')).toHaveText(['Age is required.']);
  await expect(errorsNear('City')).toHaveText(['Address is required.', 'City is required.']);

  await page.getByPlaceholder('Name').fill('Ada');
  await page.getByPlaceholder('Address').fill('Main Street 1');
  await page.getByPlaceholder('City').focus();
  await expect(errorsNear('Name')).toHaveCount(0);
  await expect(errorsNear('Age')).toHaveText(['Age is required.']);
  await expect(errorsNear('City')).toHaveText(['City is required.']);
});
