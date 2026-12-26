import { expect, test } from '../demo';

test('formats the date for each locale', async ({ page }) => {
  await expect(page.getByText('June 22, 2021')).toBeVisible();
  await expect(page.getByText('22 June 2021')).toBeVisible();
  await expect(page.getByText('令和3年6月22日')).toBeVisible();
});
