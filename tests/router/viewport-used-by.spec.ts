import type { Page } from '@playwright/test';
import { expect, test } from '../demo';

// With both components on the screen, the URL names only one of them.
test.use({ allow: /AUR3407|AUR3411/ });

/** Clicks the link and compares the content of the two viewports. */
async function check(page: Page, link: string, first: string, second: string) {
  await page.getByText(link, { exact: true }).and(page.locator('a')).click();
  const viewports = page.locator('au-viewport au-viewport');
  await expect(viewports.first()).toHaveText(first);
  await expect(viewports.last()).toHaveText(second);
}

test('loads each component into the viewport that is reserved for it', async ({ page }) => {
  await check(page, 'ce-one', '', 'ce-one');
  await check(page, 'ce-two', 'ce-two', '');
  await check(page, 'ce-two and ce-one', 'ce-two', 'ce-one');
});

test('reserves a viewport for two components', async ({ page }) => {
  await page.getByRole('link', { name: 'Two components' }).click();
  await check(page, 'ce-one', 'ce-one', '');
  await check(page, 'ce-two', 'ce-two', '');
  await check(page, 'ce-two and ce-one', 'ce-two', 'ce-one');
});

test('still loads the components into a viewport before it that is not reserved', async ({ page }) => {
  await page.getByRole('link', { name: 'Not reserved' }).click();
  await check(page, 'ce-one', 'ce-one', '');
  await check(page, 'ce-two', 'ce-two', '');
  await check(page, 'ce-two and ce-one', 'ce-two', 'ce-one');
});
