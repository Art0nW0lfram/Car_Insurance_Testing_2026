import { test, expect } from '../../fixtures';

test('[CAR-LIST-001] cars page loads successfully', async ({ carsPage }) => {
  await carsPage.goto();

  await carsPage.table.expectVisible();
});

test('[CAR-LIST-002] cars table shows the expected columns', async ({ page, carsPage }) => {
  await carsPage.goto();

  await expect(page.getByTestId('cars-table-header-vin')).toHaveText('VIN');
  await expect(page.getByTestId('cars-table-header-make')).toContainText('Manufacturer/Brand');
  await expect(page.getByTestId('cars-table-header-model')).toContainText('Model');
  await expect(page.getByTestId('cars-table-header-category')).toContainText('Emission category');
  await expect(page.getByTestId('cars-table-header-ownerName')).toContainText('Owner');
  await expect(page.getByTestId('cars-table-header-actions')).toHaveText('Actions');
});

test('[CAR-LIST-003] clicking a car row opens car details', async ({ page, carsPage }) => {
  await carsPage.goto();

  await carsPage.rowByVin('VINNONE00001').click();

  await expect(page).toHaveURL(/\/cars\/[^/]+\/view$/);
  await expect(page.getByRole('heading', { name: 'View Car' })).toBeVisible();
});

test('[CAR-LIST-004] clicking view opens car details', async ({ page, carsPage }) => {
  await carsPage.goto();

  await carsPage.rowByVin('VINNONE00001').getByRole('button', { name: 'View' }).click();

  await expect(page).toHaveURL(/\/cars\/[^/]+\/view$/);
  await expect(page.getByRole('heading', { name: 'View Car' })).toBeVisible();
});

test('[CAR-LIST-005] manufacturer filter opens with available values', async ({ page, carsPage }) => {
  await carsPage.goto();

  await carsPage.openMakeFilter();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByTestId('cars-table-filter-make-title')).toHaveText('Manufacturer/Brand');

  for (const option of ['All', 'BMW', 'Jiguli', 'Renault']) {
    await expect(dialog.getByText(option, { exact: true })).toBeVisible();
  }
});

test('[CAR-LIST-006] filter by manufacturer updates the list', async ({ carsPage }) => {
  await carsPage.goto();

  await carsPage.openMakeFilter();
  await carsPage.makeFilterOption('BMW').check();

  await expect.poll(async () => carsPage.rows.count()).toBeGreaterThan(0);
  const rows = await carsPage.rowsData();
  expect(rows.every((row) => row[1] === 'BMW')).toBe(true);
});

test('[CAR-LIST-007] model filter opens with available model values', async ({ page, carsPage }) => {
  await carsPage.goto();

  await carsPage.openModelFilter();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  for (const option of ['All', '5121', 'M5', 'Zoe']) {
    await expect(dialog.getByText(option, { exact: true })).toBeVisible();
  }
});

test('[CAR-LIST-008] filter by model updates the list', async ({ carsPage }) => {
  await carsPage.goto();

  await carsPage.openModelFilter();
  await carsPage.modelFilterOption('M5').check();

  await expect.poll(async () => carsPage.rows.count()).toBeGreaterThan(0);
  const rows = await carsPage.rowsData();
  expect(rows.every((row) => row[2] === 'M5')).toBe(true);
});

test('[CAR-LIST-009] emission category filter opens with available values', async ({ page, carsPage }) => {
  await carsPage.goto();

  await carsPage.openCategoryFilter();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  for (const option of ['All', 'ELECTRIC', 'EURO3', 'HYBRID']) {
    await expect(dialog.getByText(option, { exact: true })).toBeVisible();
  }
});

test('[CAR-LIST-010] filter by emission category updates the list', async ({ carsPage }) => {
  await carsPage.goto();

  await carsPage.openCategoryFilter();
  await carsPage.categoryFilterOption('HYBRID').check();

  await expect.poll(async () => carsPage.rows.count()).toBeGreaterThan(0);
  const rows = await carsPage.rowsData();
  expect(rows.every((row) => row[3] === 'HYBRID')).toBe(true);
});

test('[CAR-LIST-011] rows-per-page selector changes visible row count', async ({ carsPage }) => {
  await carsPage.goto();

  const initialCount = await carsPage.rows.count();
  await carsPage.pageSizeSelect.selectOption('25');

  await carsPage.pageSizeSelect.expectValue('25');

  const updatedCount = await carsPage.rows.count();
  expect(updatedCount).toBeLessThanOrEqual(25);

  if (await carsPage.nextPageButton.isEnabled()) {
    expect(updatedCount).toBeGreaterThanOrEqual(initialCount);
  }
});

test('[CAR-LIST-012] pagination next page works when there are more than 10 rows', async ({ carsPage }) => {
  await carsPage.goto();

  test.skip(await carsPage.nextPageButton.isDisabled(), 'Current environment does not have more than 10 car rows.');

  const firstRowBefore = await carsPage.rows.first().innerText();
  await carsPage.nextPageButton.click();

  await carsPage.pagination.expectContainsText('Page 2');
  await expect.poll(async () => carsPage.rows.first().innerText()).not.toBe(firstRowBefore);
});

test('[CAR-LIST-013] table handles unusual or invalid-looking values gracefully', async ({ page, carsPage }) => {
  await carsPage.goto();

  const unusualRow = carsPage.rows.filter({
    has: page.locator('td').filter({ hasText: /[^A-Za-z0-9\s-]/ }),
  });

  test.skip(
    (await unusualRow.count()) === 0,
    'Current environment does not expose a visibly unusual VIN or blank-value row on the cars list.',
  );

  await expect(unusualRow.first()).toBeVisible();
});

test('[CAR-LIST-014] owner column shows the correct linked owner name for each car', async ({ carsPage }) => {
  await carsPage.goto();

  await expect(carsPage.rowByVin('VINNONE00001')).toContainText('No License Owner');
  await expect(carsPage.rowByVin('vin1234321234321')).toContainText('Alex Rider');
  await expect(carsPage.rowByVin('vin54321214554')).toContainText('Alex Rider');
});
