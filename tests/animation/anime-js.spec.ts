import { expect, test } from '../demo';

test('counts up to the new amount, and back to 0', async ({ page }) => {
  await page.evaluate(() => { Math.random = () => 0.5; });
  const value = page.locator('.display-value');
  await expect(value).toHaveText('0');
  await value.evaluate(element => {
    const seen: string[] = (window as any).seen = [];
    new MutationObserver(() => seen.push(element.textContent!)).observe(element, { childList: true });
  });

  await page.getByRole('button', { name: 'Add Random Amount' }).click();
  await expect(value).toHaveText('5,000');
  // It shows whole numbers on the way.
  const seen = await page.evaluate(() => (window as any).seen as string[]);
  expect(new Set(seen).size).toBeGreaterThan(5);
  expect(seen.filter(text => !/^[\d,]+$/.test(text))).toEqual([]);

  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(value).toHaveText('0');
});
