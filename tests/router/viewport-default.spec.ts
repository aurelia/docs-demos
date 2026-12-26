import { expect, test } from '../demo';

// The URL names only one of the two routes that the last link loads.
test.use({ allow: /AUR3407|AUR3411/ });

test('shows the default of each viewport that nothing is loaded into', async ({ page }) => {
  const viewports = page.locator('au-viewport');
  await expect(viewports).toHaveText(['ce-one', 'ce-two 42', 'ce-one', /^\s*ce-two\s*$/]);

  await page.getByText('foo/21', { exact: true }).click();
  await expect(viewports).toHaveText(['ce-two 21', 'ce-two 42', 'ce-one', /^\s*ce-two\s*$/]);

  await page.getByText('foo/21 and ce-one').click();
  await expect(viewports).toHaveText(['ce-two 21', 'ce-one', 'ce-one', /^\s*ce-two\s*$/]);

  await page.getByText('Defaults').click();
  await expect(viewports).toHaveText(['ce-one', 'ce-two 42', 'ce-one', /^\s*ce-two\s*$/]);
});
