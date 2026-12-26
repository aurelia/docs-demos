import { expect, test } from '../demo';

test('each option changes the title or the URL for one navigation', async ({ page }) => {
  for (const { option, title, url } of [
    { option: 'title', title: 'Some title', url: '/' },
    { option: 'titleSeparator', title: 'Home-Aurelia', url: '/' },
    { option: 'queryParams', title: 'Home | Aurelia', url: '/home?foo=bar&fizz=buzz' },
    { option: 'fragment', title: 'Home | Aurelia', url: '/home#foobar' },
    { option: 'No options', title: 'Home | Aurelia', url: '/' },
  ]) {
    await page.getByRole('button', { name: option, exact: true }).click();
    await expect(page).toHaveTitle(title);
    await expect(page).toHaveURL(url);
    await expect(page.getByText(`Title: ${title}`)).toHaveText(`Title: ${title} URL: ${url}`);
  }
});
