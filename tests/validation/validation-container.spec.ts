import { expect, test } from '../demo';

test('shows the errors with the default template, or with your own one', async ({ page }) => {
  const container = (placeholder: string) => page.locator('validation-container', { has: page.getByPlaceholder(placeholder) });

  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(container('Name').locator('span')).toHaveText('Name is required.');
  await expect(container('Age').locator('span')).toHaveText('Age is required.');
  await expect(container('Address').locator('em')).toHaveText('Address is required.');
  await expect(container('City').locator('em')).toHaveText('City is required.');
  await expect(container('Address').locator('em')).toBeVisible();
  await expect(container('Address').locator('span')).toBeHidden(); // the default template

  await page.getByPlaceholder('Age').fill('42');
  await page.getByPlaceholder('City').fill('London');
  await page.getByPlaceholder('Name').focus();
  await expect(page.getByText('Age is required.')).toHaveCount(0);
  await expect(page.getByText('City is required.')).toHaveCount(0);
  await expect(container('Name').locator('span')).toBeVisible();
});
