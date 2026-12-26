import { expect, test } from '../demo';

test('starts', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Validation' })).toBeVisible();
});
