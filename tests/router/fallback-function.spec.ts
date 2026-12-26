import { expect, test } from '../demo';

test('the function chooses a component for each unknown path', async ({ page }) => {
  const component = page.locator('au-viewport');
  await expect(component).toHaveText('a');

  await page.getByRole('link', { name: 'Foo' }).click();
  await expect(component).toHaveText('nf1');

  await page.getByRole('link', { name: 'Bar' }).click();
  await expect(component).toHaveText('nf2');

  await page.goto('/foo');
  await expect(component).toHaveText('nf1');
});
