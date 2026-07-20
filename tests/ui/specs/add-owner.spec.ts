import { test, expect } from '../fixtures/ui.fixtures';

test.describe('TC2: Add Owner Workflow', () => {
  test('should successfully add a new owner @owners @smoke', async ({ ownersPage, addOwnerPage, page }) => {
    await ownersPage.goto();
    await ownersPage.addOwnerButton.expectVisible();

    await ownersPage.openAddOwner();
    await addOwnerPage.heading.expectVisible();

    const uniqueEmail = `new.user.${Date.now()}@example.com`;

    await addOwnerPage.fillForm({
      name: 'Test Automatizat',
      birthdate: '1995-10-10',
      licenseYear: '2015',
      category: 'B',
      email: uniqueEmail,
    });
    await addOwnerPage.submit();

    await ownersPage.heading.expectVisible();
    
    await page.getByPlaceholder('Search by email').fill(uniqueEmail);
    await expect(page.getByRole('cell', { name: uniqueEmail })).toBeVisible();
  });

  test('should show specific error when adding an existing user @owners @negative', async ({ ownersPage, addOwnerPage, apiOwner, page }) => {
    await ownersPage.goto();
    await ownersPage.openAddOwner();

    await addOwnerPage.fillForm({
      name: 'Duplicate User',
      birthdate: '1990-01-01',
      licenseYear: '2010',
      category: 'B',
      email: apiOwner.email as string,
    });
    
    await addOwnerPage.submit();

    const errorMessage = page.getByText('Could not create owner', { exact: false });
    await expect(errorMessage).toBeVisible();
  });
});