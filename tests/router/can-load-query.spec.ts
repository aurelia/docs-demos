import { expect, test } from '../demo';

test('c1 opens if the id in the query is even, and otherwise redirects to c2 with the query and the fragment', async ({ page }) => {
  const viewport = page.locator('au-viewport');
  await page.getByRole('button', { name: 'c1?id=42#foo-bar' }).click();
  await expect(viewport).toHaveText('c1 42 fragment: foo-bar');
  await expect(page).toHaveURL(/\/c1\?id=42#foo-bar$/);
  await page.getByRole('button', { name: 'c1?id=84' }).click();
  await expect(viewport).toHaveText('c1 84 fragment:');

  await page.getByRole('button', { name: 'c1?foo=43#fizz' }).click();
  await expect(viewport).toHaveText('c2 URL: c2?foo=43#fizz');
  await expect(page).toHaveURL(/\/c2\?foo=43#fizz$/);
  await page.getByRole('button', { name: 'c1?id=xy#buzz' }).click();
  await expect(viewport).toHaveText('c2 URL: c2?id=xy#buzz');
  await expect(page).toHaveURL(/\/c2\?id=xy#buzz$/);
});
