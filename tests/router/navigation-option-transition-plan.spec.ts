import { expect, test } from '../demo';

test('keeps the instance or creates a new one, by the route or by the navigation option', async ({ page }) => {
  for (const [name, shows] of [
    ['ce1/42 (default', 'ce1 instance: 1 activation: 1 id: 42'],
    ['ce1/43 (default', 'ce1 instance: 1 activation: 2 id: 43'],
    ['ce1/44 (override: replace', 'ce1 instance: 2 activation: 3 id: 44'],
    ['ce2/42 (default', 'ce2 instance: 1 activation: 1 id: 42'],
    ['ce2/43 (default', 'ce2 instance: 2 activation: 2 id: 43'],
    ['ce2/44 (override: invoke lifecycles', 'ce2 instance: 2 activation: 3 id: 44'],
  ]) {
    await page.getByRole('button', { name }).click();
    await expect(page.locator('ce-one, ce-two')).toHaveText(shows);
  }
});
