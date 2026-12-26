import { expect, test } from '../demo';

test('wiggles once when the button is clicked', async ({ page }) => {
  const button = page.getByRole('button');
  const animations = () => button.evaluate(element => element.getAnimations().length);
  await expect(button).toHaveText('Click to Wiggle!');
  expect(await animations()).toBe(0);

  await button.click();
  await expect(button).toHaveText('Wiggling...');
  await expect(button).toBeDisabled();
  expect(await animations()).toBe(1);

  await expect(button).toHaveText('Click to Wiggle!');
  await expect(button).toBeEnabled();
  expect(await animations()).toBe(0);
});
