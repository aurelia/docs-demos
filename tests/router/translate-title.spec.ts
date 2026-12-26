import { expect, test } from '../demo';

test('the title changes with the locale and with the page', async ({ page }) => {
  await expect(page).toHaveTitle('Aurelia - Home');

  await page.getByRole('button', { name: 'Deutsch' }).click();
  await expect(page).toHaveTitle('Aurelia - Startseite');
  await expect(page.getByText('The title of the document: Aurelia - Startseite')).toBeVisible();

  await page.getByRole('link', { name: 'Über uns' }).click();
  await expect(page.getByRole('heading')).toHaveText('Über uns');
  await expect(page).toHaveTitle('Aurelia - Über uns');

  await page.getByRole('button', { name: 'English' }).click();
  await expect(page).toHaveTitle('Aurelia - About us');
  await expect(page.getByText('The title of the document: Aurelia - About us')).toBeVisible();
});
