import { test, expect } from '../fixtures/ui.fixtures';

test.describe('TC1: Search Functionality', () => {
  test('verify default page and search for an existing email @search @smoke', async ({ ownersPage, apiOwner, page }) => {
    await ownersPage.goto();
    await ownersPage.heading.expectVisible();

    await page.getByPlaceholder('Search by email').fill(apiOwner.email as string);
    await expect(page.getByRole('cell', { name: apiOwner.email as string })).toBeVisible();
  });

  test('verify search with random characters shows not found @search @negative', async ({ ownersPage, page }) => {
    await ownersPage.goto();
    
    await page.getByPlaceholder('Search by email').fill('1234');
    await expect(page.getByText(/user not found/i)).toBeVisible();
  });
});