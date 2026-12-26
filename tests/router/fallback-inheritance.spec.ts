import { expect, test } from '../demo';

test('child A shows its own fallback', async ({ page }) => {
  await page.getByRole('link', { name: 'Child A', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Home of child A' })).toBeVisible();

  await page.getByRole('link', { name: 'Foo' }).click();
  await expect(page.getByRole('heading', { name: 'The page you are looking for does not exist in child A.' })).toBeVisible();
});

test('child B shows the fallback of the root', async ({ page }) => {
  await page.getByRole('link', { name: 'Child B', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Home of child B' })).toBeVisible();

  await page.getByRole('link', { name: 'Foo' }).click();
  await expect(page.getByRole('heading', { name: 'The page you are looking for does not exist.', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Home of child B' })).toBeVisible();
});

test('the root shows its fallback', async ({ page }) => {
  await page.goto('/foo');
  await expect(page.getByRole('heading', { name: 'The page you are looking for does not exist.', exact: true })).toBeVisible();
});
