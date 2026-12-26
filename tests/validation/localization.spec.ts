import { expect, test } from '../demo';

test('shows the errors in the selected language', async ({ page }) => {
  const errors = page.locator('validation-container span');

  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(errors).toHaveText(['Enter a value for Address.', 'An anonymous entry is not possible.', 'Enter a value for Age.']);

  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(errors).toHaveText(['Geben Sie einen Wert für Anschrift ein.', 'Ein anonymer Eintrag ist nicht möglich.', 'Geben Sie einen Wert für Alter ein.']);

  await page.getByPlaceholder('Address').fill('London');
  await page.getByPlaceholder('Name').fill('Ada');
  await page.getByPlaceholder('Age').fill('36');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(errors).toHaveText(['Anschrift braucht mindestens 10 Zeichen.', 'Alter muss mindestens 42 sein.']);

  await page.getByRole('button', { name: 'English' }).click();
  await expect(errors).toHaveText(['Address needs at least 10 characters.', 'Age has to be at least 42.']);
});
