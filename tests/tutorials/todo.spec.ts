import { expect, test } from '../demo';

test('adds a todo to the top of the list and clears the input', async ({ page }) => {
  const input = page.getByPlaceholder('What do you want to do today?');
  const todos = page.locator('.todo-item p');
  await expect(page.getByRole('heading')).toHaveText('Aurelia 2 Todo');
  await expect(todos).toHaveCount(8);
  await expect(todos.first()).toHaveText('Build something with Aurelia 2');

  await input.pressSequentially('Water the plants');
  await expect(todos).toHaveCount(8);
  await input.press('Enter');
  await expect(todos).toHaveCount(9);
  await expect(todos.first()).toHaveText('Water the plants');
  await expect(input).toHaveValue('');
});

test('strikes through a completed todo', async ({ page }) => {
  const milk = page.locator('.todo-item').filter({ hasText: 'Buy milk' }).first();
  await expect(milk).toHaveCSS('text-decoration-line', 'none');

  await milk.getByRole('checkbox').check();
  await expect(milk).toHaveCSS('text-decoration-line', 'line-through');
  await expect(page.locator('.todo-item.completed')).toHaveCount(1);

  await milk.getByRole('checkbox').uncheck();
  await expect(milk).toHaveCSS('text-decoration-line', 'none');
});

test('shows the delete button of the todo under the mouse, and deletes that todo', async ({ page }) => {
  const items = page.locator('.todo-item');
  const button = items.nth(2).locator('button');
  await expect(items.locator('p')).toHaveText([/^Build/, 'Buy milk', /^Joes/, /^Take out/, /^Build/, 'Buy milk', /^Joes/, /^Take out/]);
  await expect(button).toBeHidden();

  await items.nth(2).hover();
  await expect(button).toBeVisible();
  await button.click();
  await expect(items.locator('p')).toHaveText([/^Build/, 'Buy milk', /^Take out/, /^Build/, 'Buy milk', /^Joes/, /^Take out/]);

  await items.nth(3).hover();
  await items.nth(3).locator('button').click();
  await expect(items.locator('p')).toHaveText([/^Build/, 'Buy milk', /^Take out/, 'Buy milk', /^Joes/, /^Take out/]);
});

test('lets you edit the text of a todo in place', async ({ page }) => {
  const text = page.locator('.todo-item p').nth(1);
  await text.click();
  await expect(text).toHaveCSS('font-weight', '700');
  await text.press('End');
  await text.pressSequentially(' and bread');
  await expect(text).toHaveText('Buy milk and bread');
});
