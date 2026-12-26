import { expect, test } from '../demo';

test('the name and the age have to be right together', async ({ page }) => {
  const submit = page.getByRole('button', { name: 'Submit' });
  const message = page.getByText('The person must be Foo and 42 years old.');
  await submit.click();
  await expect(message).toBeVisible();

  await page.getByLabel('Name').fill('Foo');
  await submit.click();
  await expect(message).toBeVisible();

  await page.getByLabel('Age').fill('42');
  await submit.click();
  await expect(page.getByText('Valid')).toBeVisible();
  await expect(message).toBeHidden();

  await page.getByLabel('Name').fill('Bar');
  await submit.click();
  await expect(message).toBeVisible();
});
