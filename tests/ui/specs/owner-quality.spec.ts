import { test, expect } from '../fixtures/ui.fixtures'; // Import adaptat pentru un singur folder distanță

test.describe('Owner Features & Table Operations', () => {

  test('should filter by one driver-license category @owners @smoke', async ({ ownersPage, apiOwner }) => {
    await ownersPage.goto();
    
    await ownersPage.filterByLicenseCategories([apiOwner.driver_license_cat as any]);
    
    const row = ownersPage.rowByName(apiOwner.name);
    await expect(row).toBeVisible();
  });

  test('should filter by multiple categories @owners @regression', async ({ ownersPage, apiOwner }) => {
    await ownersPage.goto();
    
    await ownersPage.filterByLicenseCategories(['A', 'B', 'C']);
    const row = ownersPage.rowByName(apiOwner.name);
    await expect(row).toBeVisible();
  });

  test('should handle the NONE or blank license category @owners @regression', async ({ ownersPage, apiClient }) => {
    // Importul din test-data adaptat pentru folderul curent
    const { buildApiOwnerData } = await import('../../shared/data/test-data');
    const noLicensePayload = buildApiOwnerData({ driver_license_cat: 'NONE' });
    const response = await apiClient.createOwner(noLicensePayload);
    const noLicenseOwner = await response.json();

    await ownersPage.goto();
    await ownersPage.filterByLicenseCategories(['NONE']);
    
    const row = ownersPage.rowByName(noLicenseOwner.name);
    await expect(row).toBeVisible();

    await apiClient.deleteOwner(noLicenseOwner.id); // Cleanup
  });

  test('should change page size and handle pagination @owners @smoke', async ({ ownersPage }) => {
    await ownersPage.goto();
    
    await ownersPage.changePageSize('20');
    
    if (await ownersPage.nextPageButton.locator.isEnabled()) {
        await ownersPage.goToNextPage();
        await ownersPage.goToPreviousPage();
    }
  });

  // Am extras obiectul { page } direct din fixture ca să rezolvăm eroarea "protected"
  test('should navigate to cars page by clicking the row @owners @regression', async ({ ownersPage, page, apiOwner }) => {
    await ownersPage.goto();
    await ownersPage.openOwnerCarsFromRow(apiOwner.name);
    
    await expect(page).toHaveURL(/.*\/owners\/.*\/cars/);
  });

  test('should navigate to cars page using the row action @owners @regression', async ({ ownersPage, page, apiOwner }) => {
    await ownersPage.goto();
    await ownersPage.openOwnerCarsFromAction(apiOwner.name);
    
    await expect(page).toHaveURL(/.*\/owners\/.*\/cars/);
  });

  test('accessibility checks: table headers and important controls @owners @smoke', async ({ ownersPage }) => {
    await ownersPage.goto();
    
    await expect(ownersPage.addOwnerButton.locator).toHaveAccessibleName(/Add Owner/i);
    const tableHeaders = ownersPage.table.locator.locator('thead th');
    await expect(tableHeaders).not.toHaveCount(0);
  });

});