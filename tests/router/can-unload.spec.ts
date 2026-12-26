import { expect, test } from '../demo';

test('c1 stays open if the user cancels, and closes if the user agrees', async ({ page }) => {
  const viewport = page.locator('au-viewport');
  await page.getByRole('link', { name: 'c1/42' }).click();
  await expect(viewport).toHaveText('c1 42');

  page.once('dialog', async dialog => {
    expect(dialog.message()).toBe("Do you want to navigate from 'c1/42' to 'c2/43'?");
    await dialog.dismiss();
  });
  let shown = page.waitForEvent('dialog');
  await page.getByRole('link', { name: 'c2/43' }).click();
  await shown;
  await page.waitForTimeout(300);
  await expect(viewport).toHaveText('c1 42');
  await expect(page).toHaveURL(/\/c1\/42$/);

  page.once('dialog', dialog => dialog.accept());
  shown = page.waitForEvent('dialog');
  await page.getByRole('link', { name: 'c2/43' }).click();
  await shown;
  await expect(viewport).toHaveText('c2 43');
  await expect(page).toHaveURL(/\/c2\/43$/);
});
