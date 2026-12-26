import { expect, test } from '../demo';

test('counts down from 10 to 1', async ({ page }) => {
  await expect(page.locator('p')).toHaveText(['10', '9', '8', '7', '6', '5', '4', '3', '2', '1', 'Blast off!']);
});
