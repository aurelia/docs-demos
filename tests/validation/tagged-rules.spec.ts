import { expect, test } from '../demo';

test('runs only the rules with the tag', async ({ page }) => {
  const errorsOf = (title: string) => page
    .locator('section', { has: page.getByRole('heading', { name: title, exact: true }) })
    .getByRole('listitem');
  const at42 = 'Name must be at least 42 characters.';
  const at84 = 'Name must be at least 84 characters.';

  await page.getByRole('button', { name: 'Validate' }).click();
  await expect(errorsOf('Default tag')).toHaveText([at42, at84, 'Age must be at least 42.']);
  await expect(errorsOf('Default tag, only the name')).toHaveText([at42, at84]);
  await expect(errorsOf('Object tag: ruleset1')).toHaveText(['Name must be at least 5 characters.']);
  await expect(errorsOf('Object tag: ruleset2')).toHaveText(['Age must be at least 18.']);
  await expect(errorsOf('Property tag: ruleset1')).toHaveText([at42]);
  await expect(errorsOf('Property tag: ruleset2')).toHaveText([at84]);
});
