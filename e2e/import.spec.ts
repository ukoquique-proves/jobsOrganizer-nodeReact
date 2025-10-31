import { test, expect } from '@playwright/test';

// Mock API or test real import flow
// This test assumes backend has initial data seeded, and JOBS_SOURCE.md exists

test.describe('Import Flow', () => {
  test('Import jobs from markdown', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Import from Markdown' }).click();
    await expect(page.getByText(/new jobs imported/)).toBeVisible();
    // Verify job list updates
    await page.getByRole('link', { name: 'All Jobs' }).click();
    await expect(page.getByRole('list')).not.toBeEmpty();
  });
});
