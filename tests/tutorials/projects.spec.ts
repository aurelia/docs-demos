import type { Page } from '@playwright/test';
import { expect, test } from '../demo';

test.use({ timezoneId: 'UTC' });

const click = (page: Page, role: 'link' | 'button', name: string) => page.getByRole(role, { name, exact: true }).click();
const card = (page: Page, name: string) => page.locator('project-card').filter({ has: page.getByRole('heading', { name, exact: true }) });

test('opens the admin page only for the admin role', async ({ page }) => {
  await click(page, 'link', 'Admin');
  await expect(page.getByRole('heading')).toHaveText('Access denied');
  await expect(page).toHaveURL('/forbidden');

  await click(page, 'link', 'Dashboard');
  await click(page, 'button', 'Toggle Admin Role');
  await expect(page.getByText('Roles: member, admin')).toBeVisible();
  await click(page, 'link', 'Admin');
  await expect(page.getByText('Only admins can access this page.')).toBeVisible();
});

test('filters the projects and keeps the filter in the URL', async ({ page }) => {
  await page.goto('/projects');
  await expect(page.locator('project-card h3')).toHaveText(['Onboarding', 'Release prep']);

  await page.getByPlaceholder('Search projects').fill('release');
  await click(page, 'button', 'Share Filter');
  await expect(page).toHaveURL(/\/projects(\/overview)?\?q=release$/);
  await page.reload();
  await expect(page.locator('project-card h3')).toHaveText(['Release prep']);

  await click(page, 'button', 'Clear');
  await expect(page.locator('project-card h3')).toHaveCount(2);
  await expect(page).toHaveURL(/\/projects(\/overview)?$/);
});

test('shows a finished task on all pages', async ({ page }) => {
  await page.goto('/projects');
  await page.getByLabel('Schedule kickoff').check();
  await expect(page.getByText('Onboarding: Schedule kickoff completed')).toBeVisible();
  await page.getByLabel('Schedule kickoff').uncheck();
  await expect(page.getByText('Onboarding: Schedule kickoff reopened')).toBeVisible();
  await page.getByLabel('Schedule kickoff').check();

  await click(page, 'link', 'Activity');
  await expect(page.getByText('Tasks completed: 2 / 4')).toBeVisible();
  await click(page, 'link', 'Overview');
  await card(page, 'Onboarding').getByRole('link', { name: 'Open project' }).click();
  await expect(page.getByLabel('Schedule kickoff')).toBeChecked();
});

test('opens a project by its address, and shows the overview when there is no such project', async ({ page }) => {
  await page.goto('/projects/detail/beta');
  await expect(page.getByRole('heading', { name: 'Release prep' })).toBeVisible();
  await expect(page.getByText('Last navigation: projects/detail/beta')).toBeVisible();

  await page.goto('/projects/detail/nothing');
  await expect(page.locator('project-card h3')).toHaveText(['Onboarding', 'Release prep']);
  await expect(page).toHaveURL(/\/projects(\/overview)?$/);
});

test('formats dates and numbers in the chosen language, and remembers it', async ({ page }) => {
  await page.goto('/projects');
  await expect(card(page, 'Onboarding')).toContainText('2 tasks');
  await expect(card(page, 'Onboarding')).toContainText('Created on: 15/06/2024');
  await click(page, 'button', 'American English');
  await expect(card(page, 'Onboarding')).toContainText('Created on: 6/15/2024');
  await expect(card(page, 'Onboarding')).toContainText('Budget: $15,000.00');

  await card(page, 'Onboarding').getByRole('link', { name: 'Open project' }).click();
  await page.reload();
  await expect(page.getByText('Created on: June 15, 2024')).toBeVisible();
});

test('validates a new project, adds it, and asks before it loses a note', async ({ page }) => {
  await page.goto('/projects');
  await click(page, 'link', 'Add project');
  await click(page, 'button', 'Create');
  await expect(page.getByText('Project name is required.')).toBeVisible();
  await expect(page.getByLabel('Description')).toHaveValue('');
  await page.getByLabel('Project name').fill('Office move');
  await page.getByLabel('Budget').fill('2000000');
  await click(page, 'button', 'Create');
  await expect(page.locator('.validation-errors > span')).toHaveText(['Budget must be no more than 1000000.']);
  await page.getByLabel('Budget').fill('712.5');
  await click(page, 'button', 'Create');
  await expect(card(page, 'Office move')).toContainText('Budget: US$712.50');

  await card(page, 'Office move').getByRole('link', { name: 'Open project' }).click();
  await expect(page.getByRole('heading', { name: 'Office move' })).toBeVisible();
  await expect(page.getByPlaceholder('Add notes about this project...')).toHaveValue('');
  await page.getByPlaceholder('Add notes about this project...').fill('Ask for offers');
  page.once('dialog', dialog => dialog.dismiss());
  await click(page, 'link', 'Back to Overview');
  await expect(page.getByRole('heading', { name: 'Office move' })).toBeVisible();
  await click(page, 'button', 'Save');
  await click(page, 'link', 'Back to Overview');
  await expect(page.locator('project-card')).toHaveCount(3);
});

test('edits and removes a project in dialogs', async ({ page }) => {
  const dialog = page.getByRole('dialog');
  await page.goto('/projects');
  await card(page, 'Onboarding').getByRole('button', { name: 'Edit Project' }).click();
  await expect(dialog.getByRole('heading')).toHaveText('Edit Onboarding');
  await dialog.getByLabel('Project name').fill('ab');
  await dialog.getByRole('button', { name: 'Update' }).click();
  await expect(dialog.getByText('Project name must be at least 3 characters.')).toBeVisible();
  await dialog.getByLabel('Project name').fill('Hiring');
  await dialog.getByLabel('Project name').press('Tab'); // the buttons move up when the error goes away
  await expect(dialog.getByText('Project name must be at least 3 characters.')).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Update' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('project-card h3')).toHaveText(['Hiring', 'Release prep']);

  await card(page, 'Hiring').getByRole('button', { name: 'Remove' }).click();
  await expect(dialog).toContainText('Are you sure you want to delete "Hiring"?');
  await dialog.getByRole('button', { name: 'Delete' }).click();
  await expect(page.locator('project-card h3')).toHaveText(['Release prep']);
});
