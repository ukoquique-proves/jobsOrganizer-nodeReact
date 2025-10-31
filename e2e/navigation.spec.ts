import { test, expect } from '@playwright/test';

test.describe('Basic navigation', () => {
  test('Dashboard page loads', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('Jobs page shows select prompt', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'All Jobs' }).click();
    await expect(page.getByText('Select a Job')).toBeVisible();
  });
});
