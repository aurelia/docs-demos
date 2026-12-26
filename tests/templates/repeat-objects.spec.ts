import { expect, test } from '../demo';

test('shows the name and the price of each object', async ({ page }) => {
  await expect(page.getByRole('listitem')).toHaveText([
    'Red apple ($2)',
    'Laptop ($2200)',
    'Bag of self-raising flour ($3.5)',
    'Comfortable couch ($980)',
  ]);
});
