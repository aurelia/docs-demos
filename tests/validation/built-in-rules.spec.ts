import { expect, test } from '../demo';

test.use({ allow: /The email rule is not RFC 5322/ });

test('only required and minItems complain about an empty form', async ({ page }) => {
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Name is required.')).toBeVisible();
  await expect(page.getByText('Pets must contain at least 3 items.')).toBeVisible();
  await expect(page.getByText(/ (is|must|cannot) /)).toHaveCount(2);
});

const rules = [
  { field: 'Name (required)', wrong: [' '], right: ['Jane'], message: 'Name is required.' },
  { field: 'Name (matches /foo/)', wrong: ['bar'], right: ['a foo b'], message: 'Name is not correctly formatted.' },
  { field: 'Email (email)', wrong: ['jane'], right: ['jane@example.com'], message: 'Email is not a valid email.' },
  { field: 'Name (minLength 5)', wrong: ['Jane'], right: ['Janet'], message: 'Name must be at least 5 characters.' },
  { field: 'Name (maxLength 5)', wrong: ['Janett'], right: ['Janet'], message: 'Name cannot be longer than 5 characters.' },
  { field: 'Age (min 42)', wrong: ['41'], right: ['42'], message: 'Age must be at least 42.' },
  { field: 'Age (max 42)', wrong: ['43'], right: ['42'], message: 'Age must be at most 42.' },
  { field: 'Age (range 42 to 84)', wrong: ['41', '85'], right: ['42', '84'], message: 'Age must be between or equal to 42 and 84.' },
  { field: 'Age (between 42 and 84)', wrong: ['42', '84'], right: ['43', '83'], message: 'Age must be between but not equal to 42 and 84.' },
  { field: 'Name (equals John Doe)', wrong: ['Jane Doe'], right: ['John Doe'], message: 'Name must be John Doe.' },
];

test('shows the message of each rule when the reader leaves the field', async ({ page }) => {
  for (const { field, wrong, right, message } of rules) {
    for (const [index, value] of wrong.entries()) {
      await page.getByLabel(field).fill(value);
      await page.getByLabel(field).blur();
      await expect(page.getByText(message)).toBeVisible();

      await page.getByLabel(field).fill(right[index]);
      await page.getByLabel(field).blur();
      await expect(page.getByText(message)).toBeHidden();
    }
  }
});

test('counts the pets', async ({ page }) => {
  const submit = page.getByRole('button', { name: 'Submit' });
  await submit.click();
  await expect(page.getByText('Pets must contain at least 3 items.')).toBeVisible();

  for (const pet of ['Cat', 'Dog', 'Fish']) {
    await page.getByLabel(pet).first().check(); // minItems
    await page.getByLabel(pet).last().check(); // maxItems
  }
  await submit.click();
  await expect(page.getByText('Pets must contain at least 3 items.')).toBeHidden();
  await expect(page.getByText('Pets cannot contain more than 3 items.')).toBeHidden();

  await page.getByLabel('Parrot').last().check();
  await submit.click();
  await expect(page.getByText('Pets cannot contain more than 3 items.')).toBeVisible();
});
