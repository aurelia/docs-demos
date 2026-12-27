import { expect, test } from '../demo';

test('shows the five components in the order of the array', async ({ page }) => {
  await expect(page.locator('.container > *')).toHaveCount(5);
  expect(await page.locator('.container > *').evaluateAll(elements => elements.map(element => element.localName)))
    .toEqual(['notes-component', 'geoip-component', 'date-component', 'exchange-component', 'dog-component']);
  await expect(page.locator('date-component h4')).toHaveText(await page.evaluate(() => new Date().toDateString()));
});

test('shows the data that the API returns', async ({ page }) => {
  await expect(page.locator('geoip-component li')).toHaveText([/IP address:\s+203\.0\.113\.7/, /Country:\s+Australia/, /Timezone:\s+Australia\/Brisbane/]);
  await expect(page.locator('exchange-component h3')).toHaveText('$1 USD equals:');
  await expect(page.locator('exchange-component li')).toHaveText([
    '$1.52 Australian Dollars (AUD)', '$1.68 New Zealand Dollars (NZD)', '$1.37 Canadian Dollars (CAD)', '£0.75 British Pounds (GBP)',
  ]);
  const dog = page.locator('dog-component img');
  await dog.scrollIntoViewIfNeeded();
  await expect.poll(() => dog.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
});

test('adds a note to the top of the list, and deletes the note whose button you click', async ({ page }) => {
  const input = page.getByRole('textbox');
  const notes = page.locator('.notes li');
  await expect(notes).toHaveText([/^Complete Aurelia 2 dashboard tutorial/]);

  for (const note of ['Buy milk', 'Water the plants']) {
    await input.fill(note);
    await page.getByRole('button', { name: 'Add note' }).click();
    await expect(input).toHaveValue('');
  }
  await expect(notes).toHaveText([/^Water the plants/, /^Buy milk/, /^Complete/]);

  await notes.nth(1).getByRole('button', { name: 'x' }).click();
  await expect(notes).toHaveText([/^Water the plants/, /^Complete/]);
});

test.describe('without an answer from the API', () => {
  test.use({ allow: /Failed to load resource/ });

  test('shows the error message in the component', async ({ page }) => {
    await page.route('**/dog.json', route => route.fulfill({ status: 500 }));
    await page.reload();
    await expect(page.locator('dog-component')).toHaveText('Error: Unable to fetch doggo :(');
    await expect(page.locator('exchange-component li')).toHaveCount(4);
  });
});
