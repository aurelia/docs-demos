import type { Page } from '@playwright/test';
import { expect, test } from '../demo';

const at = (page: Page, label: string) => {
  const input = page.getByLabel(label, { exact: true });
  return { input, errors: page.locator('validation-container', { has: input }).locator('span') };
};
const required = ['Name is required.'];
const invalid = ['Name is not correctly formatted.'];

for (const label of ['manual', 'blur on a custom element']) {
  test(`${label}: shows an error only after a click on the button`, async ({ page }) => {
    const { input, errors } = at(page, label);
    await input.fill('bar');
    await input.blur();
    await page.waitForTimeout(300);
    await expect(errors).toHaveCount(0);

    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(errors).toHaveText(invalid);
  });
}

for (const label of ['blur', 'focusout on a custom element']) {
  test(`${label}: shows an error when the input loses the focus`, async ({ page }) => {
    const { input, errors } = at(page, label);
    await input.fill('bar');
    await page.waitForTimeout(300);
    await expect(errors).toHaveCount(0);

    await input.blur();
    await expect(errors).toHaveText(invalid);
  });
}

test('change: shows an error while the user types', async ({ page }) => {
  const { input, errors } = at(page, 'change');
  await input.fill('f');
  await expect(errors).toHaveText(invalid);
  await input.fill('foo');
  await expect(errors).toHaveCount(0);
  await input.fill('');
  await expect(errors).toHaveText(required);
});

for (const label of ['changeOrBlur', 'changeOrFocusout on a custom element']) {
  test(`${label}: shows the first error when the input loses the focus, and then reacts to every change`, async ({ page }) => {
    const { input, errors } = at(page, label);
    await input.focus();
    await input.blur();
    await input.fill('f');
    await page.waitForTimeout(300);
    await expect(errors).toHaveCount(0);

    await input.blur();
    await expect(errors).toHaveText(invalid);
    await input.fill('foo');
    await expect(errors).toHaveCount(0);
    await input.fill('fo');
    await expect(errors).toHaveText(invalid);
  });
}
