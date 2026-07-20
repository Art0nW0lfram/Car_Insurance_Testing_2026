import { test, expect } from '../fixtures/ui.fixtures';

test.describe('TC5: Pagination and Rows Display', () => {

  test('verify layout and view cars button on the second page @pagination @bug', async ({ ownersPage, page }) => {
    await ownersPage.goto();
    await ownersPage.heading.expectVisible();

    await page.getByRole('button', { name: /next/i }).click();

    const viewCarsButton = page.getByRole('button', { name: /view cars/i }).first();
    await expect(viewCarsButton).toBeVisible();

  });

  test('verify layout when changing rows per page dropdown @pagination @bug', async ({ ownersPage, page }) => {
    await ownersPage.goto();
    await ownersPage.heading.expectVisible();

    const rowsDropdown = page.getByRole('combobox'); 
    await rowsDropdown.selectOption('25');

    const viewCarsButton = page.getByRole('button', { name: /view cars/i }).first();
    await expect(viewCarsButton).toBeVisible();
  });
  
});