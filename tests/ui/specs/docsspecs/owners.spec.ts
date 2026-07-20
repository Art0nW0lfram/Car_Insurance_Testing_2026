import { test, expect } from '../../fixtures';
import { isBlankOrNone } from '../../../shared/data';

test('[OWN-LIST-001] owners page loads successfully', async ({ ownersPage }) => {
  await ownersPage.goto();

  await ownersPage.table.expectVisible();
});

test('[OWN-LIST-002] owners table shows the expected columns', async ({ page, ownersPage }) => {
  await ownersPage.goto();

  await expect(page.getByTestId('owners-table-header-name')).toHaveText('Name');
  await expect(page.getByTestId('owners-table-header-birthdate')).toHaveText('Birthdate');
  await expect(page.getByTestId('owners-table-header-year_of_driver_license')).toHaveText('License Year');
  await expect(page.getByTestId('owners-table-header-driver_license_cat')).toContainText('License Category');
  await expect(page.getByTestId('owners-table-header-email')).toHaveText('Email');
  await expect(page.getByTestId('owners-table-header-actions')).toHaveText('Actions');
});

test('[OWN-LIST-003] add owner button opens the add owner form', async ({ page, ownersPage }) => {
  await ownersPage.goto();

  await ownersPage.openAddOwner();

  await expect(page).toHaveURL('/owners/add');
  await expect(page.getByRole('heading', { name: 'Add Owner' })).toBeVisible();
});

test('[OWN-LIST-004] clicking an owner row opens that owner cars page', async ({ page, ownersPage }) => {
  await ownersPage.goto();

  await ownersPage.openOwnerCarsFromRow('Alex Rider');

  await expect(page).toHaveURL(/\/owners\/[^/]+\/cars$/);
  await expect(page.getByRole('heading', { name: "Alex Rider's Cars" })).toBeVisible();
});

test('[OWN-LIST-005] clicking view cars opens that owner cars page', async ({ page, ownersPage }) => {
  await ownersPage.goto();

  await ownersPage.openOwnerCarsFromAction('Alex Rider');

  await expect(page).toHaveURL(/\/owners\/[^/]+\/cars$/);
  await expect(page.getByRole('heading', { name: "Alex Rider's Cars" })).toBeVisible();
});

test('[OWN-LIST-006] driver category filter opens correctly', async ({ page, ownersPage }) => {
  await ownersPage.goto();

  await ownersPage.openDriverCategoryFilter();

  const dialog = ownersPage.driverCategoryDialog;
  await dialog.expectVisible();
  await expect(dialog.locator.getByTestId('owners-table-filter-driver_license_cat-title')).toHaveText(
    'Driver category',
  );

  for (const option of ['Select all', 'A', 'B', 'C', 'D', 'E', 'NONE']) {
    await expect(dialog.locator.getByText(option, { exact: true })).toBeVisible();
  }
});

test('[OWN-LIST-007] driver category filter can be closed', async ({ ownersPage }) => {
  await ownersPage.goto();

  await ownersPage.openDriverCategoryFilter();
  await ownersPage.driverCategoryCloseButton.click();

  await ownersPage.driverCategoryDialog.expectHidden();
});

test('[OWN-LIST-008] filter by one license category', async ({ ownersPage }) => {
  await ownersPage.goto();

  await ownersPage.openDriverCategoryFilter();
  await ownersPage.driverCategoryOption('A').check();

  await expect.poll(async () => ownersPage.rows.count()).toBeGreaterThan(0);
  const rows = await ownersPage.rowsData();
  expect(rows.every((row) => row[3] === 'A')).toBe(true);
});

test('[OWN-LIST-009] filter by NONE license category', async ({ ownersPage }) => {
  await ownersPage.goto();

  await ownersPage.openDriverCategoryFilter();
  await ownersPage.driverCategoryOption('NONE').check();

  await expect.poll(async () => ownersPage.rows.count()).toBeGreaterThan(0);
  const rows = await ownersPage.rowsData();
  expect(rows.every((row) => isBlankOrNone(row[3]))).toBe(true);
});

test('[OWN-LIST-010] select all keeps all categories visible', async ({ ownersPage }) => {
  await ownersPage.goto();

  const baselineCount = await ownersPage.rows.count();
  await ownersPage.openDriverCategoryFilter();
  await ownersPage.driverCategoryOption('A').check();
  await expect.poll(async () => ownersPage.rows.count()).toBeGreaterThan(0);

  await ownersPage.driverCategoryOption('Select all').check();

  await expect.poll(async () => ownersPage.rows.count()).toBe(baselineCount);
});

test('[OWN-LIST-011] pagination next page moves to the next page when more than 10 rows exist', async ({
  ownersPage,
}) => {
  await ownersPage.goto();

  test.skip(
    await ownersPage.nextPageButton.isDisabled(),
    'Current environment does not have more than 10 owner rows.',
  );

  const firstRowBefore = await ownersPage.firstRowCells();
  await ownersPage.nextPageButton.click();

  await ownersPage.pagination.expectContainsText('Page 2');
  await expect.poll(async () => ownersPage.firstRowCells()).not.toEqual(firstRowBefore);
});

test('[OWN-LIST-012] pagination previous page returns to the first page', async ({ ownersPage }) => {
  await ownersPage.goto();

  test.skip(
    await ownersPage.nextPageButton.isDisabled(),
    'Current environment does not have more than 10 owner rows.',
  );

  await ownersPage.nextPageButton.click();
  await ownersPage.pagination.expectContainsText('Page 2');

  await ownersPage.previousPageButton.click();

  await ownersPage.pagination.expectContainsText('Page 1');
});

test('[OWN-LIST-013] changing rows-per-page updates the number of visible rows', async ({ ownersPage }) => {
  await ownersPage.goto();

  const initialCount = await ownersPage.rows.count();
  await ownersPage.pageSizeSelect.selectOption('25');

  await ownersPage.pageSizeSelect.expectValue('25');

  const updatedCount = await ownersPage.rows.count();
  expect(updatedCount).toBeLessThanOrEqual(25);

  if (await ownersPage.nextPageButton.isEnabled()) {
    expect(updatedCount).toBeGreaterThanOrEqual(initialCount);
  }
});

test('[OWN-LIST-014] table handles blank license category without layout issues', async ({ ownersPage }) => {
  await ownersPage.goto();

  const row = ownersPage.rowByName('No License Owner');
  await expect(row).toBeVisible();

  const cells = await ownersPage.rowCells(row);
  expect(cells[3]).toBe('');
});
