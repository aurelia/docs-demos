import { expect, test } from '../demo';

test('handles the events that the .bs attributes name', async ({ page }) => {
  await page.getByRole('button', { name: 'Fire bs.foo.bar', exact: true }).click();
  await expect(page.getByRole('listitem')).toHaveText(['bs.foo.bar']);

  await page.getByRole('button', { name: 'Fire bs.foo.fizz', exact: true }).click();
  await page.getByRole('button', { name: 'Fire bs.foo.bar.fizz', exact: true }).click();
  await expect(page.getByRole('listitem')).toHaveText(['bs.foo.bar', 'bs.foo.fizz', 'bs.foo.bar.fizz']);
});

test('prevents the default action of the event', async ({ page }) => {
  const goesOn = await page.locator('div').first().evaluate(
    element => element.dispatchEvent(new Event('bs.foo.bar', { cancelable: true })),
  );
  expect(goesOn).toBe(false);
});
