import { expect, test } from '../demo';

test('has a blue background', async ({ page }) => {
  await expect(page.getByText('My background is blue')).toHaveCSS('background-color', 'rgb(0, 0, 255)');
});
