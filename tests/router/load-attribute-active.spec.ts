import { expect, test } from '../demo';

test('the link of the page that is shown is bold, and no other', async ({ page }) => {
  const [first, second] = [page.getByRole('link', { name: 'foo/1' }), page.getByRole('link', { name: 'foo/2' })];
  await expect(first).not.toHaveClass('active');
  await expect(second).not.toHaveClass('active');

  await first.click();
  await expect(page.getByText('id: 1')).toBeVisible();
  await expect(first).toHaveClass('active');
  await expect(second).not.toHaveClass('active');

  await second.click();
  await expect(page.getByText('id: 2')).toBeVisible();
  await expect(first).not.toHaveClass('active');
  await expect(second).toHaveClass('active');

  await page.goBack();
  await expect(first).toHaveClass('active');
});
