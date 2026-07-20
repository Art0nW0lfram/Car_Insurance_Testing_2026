import { test, expect } from '@playwright/test';

test('TC1: Search functionality', async ({ page }) => {
  // Step 1: Access app
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Owners' })).toBeVisible();

  // BEST PRACTICE: Dynamically read an existing email from the first row
  const firstRow = page.locator('tbody tr').first();
  await expect(firstRow).toBeVisible(); // Wait for data to load
  
  // Assuming Email is the 5th column (index 4)
  const existingEmail = await firstRow.locator('td').nth(4).innerText(); 

  // Step 2: Searching an existing email
  const searchInput = page.getByTestId('owners-search-input');
  await searchInput.fill(existingEmail);

  // Expected Result 2: to see only the searched email
  await expect(page.getByRole('cell', { name: existingEmail })).toBeVisible();

  // Step 3: Adding random characters: 1234
  await searchInput.fill('1234');

  // Expected Result 3: to see user not found
  // UPDATED: Matched the actual text shown in the DOM snapshot
  await expect(page.getByText('No owners found.')).toBeVisible(); 
});