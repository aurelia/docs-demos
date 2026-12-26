import { expect, test } from '../demo';

test('shows one list item for each string', async ({ page }) => {
  await expect(page.getByRole('listitem')).toHaveText([
    'Red apple',
    'Laptop',
    'Bag of self-raising flour',
    'Comfortable couch',
  ]);
});
