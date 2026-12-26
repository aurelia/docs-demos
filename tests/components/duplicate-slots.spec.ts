import { expect, test } from '../demo';

test('projects the name into both slots', async ({ page }) => {
  await expect(page.getByText('John Doe')).toHaveCount(1);
  await expect(page.getByText('Role1')).toHaveCount(0);

  await page.getByRole('button', { name: 'Toggle details' }).click();
  await expect(page.getByText('John Doe')).toHaveCount(2);
  await expect(page.getByText('Role1')).toBeVisible();
  await expect(page.getByText('Lorem ipsum')).toBeVisible();

  await page.getByRole('button', { name: 'Toggle details' }).click();
  await expect(page.getByText('John Doe')).toHaveCount(1);
});
