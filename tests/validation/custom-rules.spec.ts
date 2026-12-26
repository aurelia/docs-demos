import { expect, test } from '../demo';

for (const field of ['Name (satisfies)', 'Name (NotTestName)']) {
  test(`${field} doesn't accept the test names`, async ({ page }) => {
    for (const name of ['John Doe', 'Max Mustermann']) {
      await page.getByLabel(field).fill(name);
      await page.getByRole('button', { name: 'Submit' }).click();
      await expect(page.getByText('Name is invalid.')).toHaveCount(1);

      await page.getByLabel(field).fill('Jane Doe');
      await page.getByRole('button', { name: 'Submit' }).click();
      await expect(page.getByText('Name is invalid.')).toHaveCount(0);
    }
  });
}

test('the age must be a whole number from 42 to 84', async ({ page }) => {
  const message = page.getByText('Age must be between or equal to 42 and 84.');
  for (const [wrong, right] of [['41', '42'], ['85', '84'], ['50.5', '50']]) {
    await page.getByLabel('Age').fill(wrong);
    await page.getByLabel('Age').blur();
    await expect(message).toBeVisible();

    await page.getByLabel('Age').fill(right);
    await page.getByLabel('Age').blur();
    await expect(message).toBeHidden();
  }
});
