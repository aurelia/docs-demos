import { expect, test } from '../demo';

test('requires the guardian name only for a minor', async ({ page }) => {
  const submit = page.getByRole('button', { name: 'Submit' });
  const message = page.getByText('Guardian Name is required.');
  await submit.click();
  await expect(message).toBeVisible();

  await page.getByLabel('Age').fill('18');
  await submit.click();
  await expect(message).toBeHidden();

  await page.getByLabel('Age').fill('9');
  await submit.click();
  await expect(message).toBeVisible();

  await page.getByLabel('Guardian name').fill('Jane Doe');
  await submit.click();
  await expect(message).toBeHidden();
});
