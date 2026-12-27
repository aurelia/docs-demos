import { expect, test } from '../demo';

test.use({ allow: /The email rule is not RFC 5322/ });

test('shows the errors and turns the inputs red', async ({ page }) => {
  const errors = page.getByRole('listitem');
  const add = page.getByRole('button', { name: 'Add' });

  await add.click();
  await expect(errors).toHaveText(['First Name is required.', 'Last Name is required.', 'Age is required.', 'Type is required.', 'Email is required.']);
  await expect(page.locator('input.error')).toHaveCount(4);
  await expect(page.getByText('Customer')).toHaveClass('error');

  await page.getByPlaceholder('First Name').fill('Ada');
  await page.getByPlaceholder('Last Name').fill('Lovelace');
  await page.getByPlaceholder('Age').fill('17');
  await page.getByPlaceholder('Email Address').fill('ada');
  await page.getByLabel('Customer').check();
  await expect(page.getByText('Type is required.')).toHaveCount(0);
  await add.click();
  await expect(errors).toHaveText(['Age must be at least 18.', 'Email is not a valid email.']);
  await expect(page.getByPlaceholder('First Name')).not.toHaveClass(/error/);
  await expect(page.getByPlaceholder('Age')).toHaveCSS('border-top-color', 'rgb(255, 0, 0)');

  await page.getByPlaceholder('Age').fill('36');
  await page.getByPlaceholder('Email Address').fill('ada@example.com');
  await add.click();
  await expect(errors).toHaveCount(0);
});

test('asks for a website only if the type is user', async ({ page }) => {
  const input = page.getByPlaceholder('http://google.com');
  const error = page.getByText('Website is required when creating a new user.');

  await page.getByLabel('Customer').check();
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByText('First Name is required.')).toBeVisible();
  await expect(input).toHaveCount(0);
  await expect(error).toHaveCount(0);

  await page.getByLabel('User').check();
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(input).toHaveClass('error');
  await expect(error).toBeVisible();
});
