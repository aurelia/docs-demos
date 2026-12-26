import { expect, test } from '../demo';

// The demo writes the error of the failed request to the console.
test.use({ allow: /^error: Fetch error:/ });

test('calls the function again only when its parameter changes', async ({ page }) => {
  await expect(page.getByText('Advice ID: 1')).toBeVisible();
  const calls: string[] = [];
  page.on('console', message => { if (message.type() === 'log') calls.push(message.text()); });

  await page.getByRole('button', { name: 'Get New Advice' }).click();
  await expect(page.getByText('Fetching advice...')).toBeVisible();
  await expect(page.getByText('Advice ID: 2')).toBeVisible();
  expect(calls).toEqual(['Fetching advice, attempt: 1']);

  await page.getByRole('button', { name: 'Get New Advice' }).click();
  await expect(page.getByText('Failed to get advice.')).toBeVisible();

  await page.getByRole('button', { name: 'Try Again' }).click();
  await expect(page.getByText('Advice ID: 1')).toBeVisible();
  expect(calls).toEqual(['Fetching advice, attempt: 1', 'Fetching advice, attempt: 2', 'Fetching advice, attempt: 3']);
});
