import { expect, test } from '../demo';

test('updates the greeting while you type', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Hello, World!' })).toBeVisible();
  await expect(page.getByRole('textbox')).toHaveValue('World');

  await page.getByRole('textbox').press('End');
  await page.getByRole('textbox').pressSequentially(' and you');
  await expect(page.getByRole('heading', { name: 'Hello, World and you!' })).toBeVisible();
});
