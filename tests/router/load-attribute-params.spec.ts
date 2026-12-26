import { expect, test } from '../demo';

const links = [
  { name: 'C2 {p1: 1}', url: '/c2/1/foo', shows: 'c2 p1: 1 p2: p3: query:' },
  { name: 'C2 {p1: 2, p2: 3}', url: '/c2/2/foo/3', shows: 'c2 p1: 2 p2: 3 p3: query:' },
  { name: 'C2 {p1: 4, p3: 5}', url: '/c2/4/foo?p3=5', shows: 'c2 p1: 4 p2: p3: query: p3=5' },
  { name: 'C2 {p1: 6, p2: 7, p3: 8}', url: '/c2/6/foo/7/bar/8', shows: 'c2 p1: 6 p2: 7 p3: 8 query:' },
  {
    name: `C2 {p1: 9, p2: 10, p3: 11, p4: 'awesome', p5: 'possum'}`,
    url: '/c2/9/foo/10/bar/11?p4=awesome&p5=possum',
    shows: 'c2 p1: 9 p2: 10 p3: 11 query: p4=awesome&p5=possum',
  },
];

test('each link has the path that takes the most parameters', async ({ page }) => {
  await expect(page.locator('c-one')).toBeVisible();
  for (const { name, url, shows } of links) {
    await page.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(url);
    await expect(page.locator('c-two')).toHaveText(shows);
  }
});
