import { expect, test } from '../demo';

test('takes the errors from the keys below "validation", and the other texts from the keys next to it', async ({ page }) => {
  const error = page.locator('validation-container span');

  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(error).toHaveText('Enter a value for Address.');

  await page.getByLabel('Your address').fill('London');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(error).toHaveText('Address needs at least 10 characters.');

  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(page.getByLabel('Ihre Anschrift')).toHaveValue('London');
  await expect(error).toHaveText('Anschrift braucht mindestens 10 Zeichen.');
});
