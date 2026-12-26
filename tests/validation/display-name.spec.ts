import { expect, test } from '../demo';

test('uses the display name in the message', async ({ page }) => {
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('First line of address is required.')).toBeVisible();

  await page.getByLabel('Address').fill('Main Street 1');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('First line of address is required.')).toBeHidden();
});

test('counts the wrong guesses in the message', async ({ page }) => {
  const guess = page.getByLabel('Guess the number');
  const target = (await page.getByText('Guess the number').textContent()).match(/\d+/)[0];

  await guess.fill('100');
  for (const attempt of [1, 2, 3]) {
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText(`Attempt ${attempt} is incorrect.`)).toBeVisible();
  }

  await guess.fill(target);
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('is incorrect.')).toBeHidden();
});
