import { expect, test } from '../demo';

test('tells the subscriber about every change, until it is removed', async ({ page }) => {
  const events = page.getByRole('listitem');
  const click = (name: string) => page.getByRole('button', { name }).click();

  await click('Add the subscriber');
  await click('Validate');
  await expect(events).toHaveText([/^\s*validate\s*Added: Age is required.\s*$/]);

  await page.getByPlaceholder('Age').fill('42');
  await click('Validate');
  await expect(events).toHaveCount(2);
  await expect(events.last()).toHaveText(/^\s*validate\s*Added: Valid.\s*Removed: Age is required.\s*$/);

  await click('Reset');
  await expect(events).toHaveCount(3);
  await expect(events.last()).toHaveText(/^\s*reset\s*Removed: Valid.\s*$/);

  await click('Remove the subscriber');
  await click('Validate');
  await page.waitForTimeout(300);
  await expect(events).toHaveCount(3);
});
