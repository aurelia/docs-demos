import type { Page } from '@playwright/test';
import { expect, test } from '../demo';

const click = (page: Page, name: string) => page.getByRole('button', { name }).click();
const all = ['Name is required.', 'Age is required.', 'City is required.'];

test('validates everything, one object, or one property', async ({ page }) => {
  const errors = page.getByRole('listitem');

  await click(page, 'Validate the name');
  await expect(errors).toHaveText(['Name is required.']);
  await click(page, 'Validate the person');
  await expect(errors).toHaveText(['Name is required.', 'Age is required.']);
  await click(page, 'Validate everything');
  await expect(errors).toHaveText(all);
});

test('resets everything, one object, or one property', async ({ page }) => {
  const errors = page.getByRole('listitem');

  await click(page, 'Validate everything');
  await expect(errors).toHaveText(all);
  await click(page, 'Reset the name');
  await expect(errors).toHaveText(['Age is required.', 'City is required.']);
  await click(page, 'Reset the person');
  await expect(errors).toHaveText(['City is required.']);
  await click(page, 'Reset everything');
  await expect(errors).toHaveCount(0);
});
