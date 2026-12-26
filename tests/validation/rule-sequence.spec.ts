import { expect, test } from '../demo';

test.use({ allow: /The email rule is not RFC 5322/ });

test('executes the UniqueRule only after the other rules', async ({ page }) => {
  const email = page.getByLabel('Email');
  const submit = page.getByRole('button', { name: 'Submit' });

  await submit.click();
  await expect(page.getByText('Email is required.')).toBeVisible();
  await email.fill('test');
  await submit.click();
  await expect(page.getByText('Email is not a valid email.')).toBeVisible();
  await expect(page.getByText('Executions of UniqueRule: 0')).toBeVisible();

  await email.fill('test@example.com');
  await submit.click();
  await expect(page.getByText('test@example.com is not unique.')).toBeVisible();
  await expect(page.getByText('Executions of UniqueRule: 1')).toBeVisible();

  await email.fill('jane@example.com');
  await submit.click();
  await expect(page.getByText('is not unique.')).toBeHidden();
  await expect(page.getByText('Executions of UniqueRule: 2')).toBeVisible();
});
