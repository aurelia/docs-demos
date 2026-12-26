import { expect, test } from '../demo';

test('shows the errors in red, below the inputs', async ({ page }) => {
  await page.getByRole('button', { name: 'Submit' }).click();

  for (const name of ['Name', 'Age']) {
    const error = page.getByText(`${name} is required.`);
    await expect(error).toHaveCSS('color', 'rgb(255, 0, 0)');

    const input = await page.getByPlaceholder(name).boundingBox();
    expect((await error.boundingBox())!.y).toBeGreaterThanOrEqual(input!.y + input!.height);
  }

  await page.getByPlaceholder('Name').fill('Ada');
  await page.getByPlaceholder('Age').focus();
  await expect(page.getByText('Name is required.')).toHaveCount(0);
});
