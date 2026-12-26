import { expect, test } from '../demo';

test('the router handles a plain link', async ({ page }) => {
  await page.evaluate(() => document.body.classList.add('same-document'));
  await page.getByRole('link', { name: 'About' }).click();
  await expect(page.getByRole('heading')).toHaveText('About');
  await expect(page.locator('body')).toHaveClass('same-document');
});

test('the browser follows an absolute URL', async ({ page }) => {
  await page.route('https://example.com/', route => route.fulfill({ body: 'Another website' }));
  await expect(page.getByRole('link', { name: 'mailto: URL' })).toHaveAttribute('href', 'mailto:jane@example.com');
  await page.getByRole('link', { name: 'Absolute URL' }).click();
  await expect(page.getByText('Another website')).toBeVisible();
});

for (const name of ['With external', 'With data-external']) {
  test(`the browser opens the file of the link "${name}"`, async ({ page }) => {
    await page.getByRole('link', { name, exact: true }).click();
    await expect(page.getByText('A text file on the server')).toBeVisible();
    await expect(page).toHaveURL('/terms.txt');
  });
}

test('the browser opens a new tab for a target, and saves a download', async ({ page }) => {
  const newTab = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'With target="_blank"' }).click();
  await expect((await newTab).getByRole('heading')).toHaveText('About');
  await expect(page.getByRole('heading')).toHaveText('Home');

  const download = page.waitForEvent('download');
  await page.getByRole('link', { name: 'With download' }).click();
  expect((await download).suggestedFilename()).toBe('terms.txt');
});
