import { expect, test } from '../demo';

// The URL of 2.0 has only the route of the first viewport. RC.2 also writes the second one: /workaround+c2/43@right.
test.use({ allow: /AUR3407/ });

for (const kind of ['c1-path', 'c1-route-id']) {
  test(`${kind} opens with an even id, and redirects to c2 otherwise`, async ({ page }) => {
    const viewport = page.locator('au-viewport').first();
    await page.getByRole('link', { name: `${kind}/42` }).click();
    await expect(viewport).toHaveText('c1 42');
    await expect(page).toHaveURL(new RegExp(`/${kind}/42$`));

    const length = await page.evaluate(() => history.length);
    await page.getByRole('link', { name: `${kind}/43` }).click();
    await expect(viewport).toHaveText('c2 43');
    await expect(page).toHaveURL(/\/c2\/43$/);
    expect(await page.evaluate(() => history.length)).toBe(length + 1);
  });
}

test('c1-siblings redirects to two components side by side', async ({ page }) => {
  const viewports = page.locator('au-viewport');
  await page.getByRole('link', { name: 'c1-siblings/42' }).click();
  await expect(viewports).toHaveText(['c1 42', '']);
  await page.getByRole('link', { name: 'c1-siblings/43' }).click();
  await expect(viewports).toHaveText(["c1 can't be loaded", 'c2 43']);
  await expect(page).toHaveURL(/\/workaround/);

  await page.getByRole('link', { name: 'c1-path/xy' }).click();
  await expect(viewports).toHaveText(['c2 xy', '']);
});
