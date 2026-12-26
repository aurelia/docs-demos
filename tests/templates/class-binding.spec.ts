import { expect, test } from '../demo';

test('adds and removes the class', async ({ page }) => {
  const text = page.getByText('I am selected (I think)');
  await expect(text).toHaveClass(/\bselected\b/);
  await expect(text).toHaveCSS('color', 'rgb(0, 128, 0)');

  await page.getByRole('button').click();
  await expect(text).not.toHaveClass(/\bselected\b/);
  await expect(text).toHaveCSS('color', 'rgb(255, 0, 0)');

  await page.getByRole('button').click();
  await expect(text).toHaveClass(/\bselected\b/);
});
