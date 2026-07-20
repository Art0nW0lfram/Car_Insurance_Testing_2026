import { test, expect } from '../../fixtures';
import { KNOWN_CAR_IDS, todayIsoDate, uniqueClaimData } from '../../../shared/data';

test('[CAR-VIEW-001] view car page loads successfully', async ({ viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.heading.expectVisible();
});

test('[CAR-VIEW-002] car fields are displayed as read-only', async ({ page, viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  for (const testId of [
    'owner_id-input',
    'vin-input',
    'make-input',
    'model-input',
    'year_of_manufacture-input',
    'power-input',
    'cc-input',
    'category-input',
  ]) {
    await expect(page.getByTestId(testId)).toBeDisabled();
  }
});

test('[CAR-VIEW-003] policy panel is visible', async ({ page, viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await expect(page.getByRole('heading', { name: 'Policy' })).toBeVisible();
  await expect(page.getByText('Active policy available')).toBeVisible();
});

test('[CAR-VIEW-004] active policy status is shown', async ({ page, viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await expect(page.getByText('Active policy available')).toBeVisible();
});

test('[CAR-VIEW-005] add policy is disabled when an active policy already exists', async ({ viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.addPolicyButton.expectDisabled();
});

test('[CAR-VIEW-006] see history opens the history modal', async ({ page, viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.openHistory();

  await viewCarPage.historyDialog.expectVisible();
  await expect(page.getByTestId('car-history-table')).toBeVisible();
});

test('[CAR-VIEW-007] history modal can be closed', async ({ viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.openHistory();
  await viewCarPage.closeHistoryWithCancel();

  await viewCarPage.historyDialog.expectHidden();
});

test('[CAR-VIEW-008] history modal shows both policy and claim records', async ({ viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.openHistory();

  await expect(viewCarPage.historyDialog.locator.getByText('POLICY')).toBeVisible();
  await expect(viewCarPage.historyDialog.locator.getByText('CLAIM')).toBeVisible();
});

test('[CAR-VIEW-009] history entries display type, reference, dates, provider, amount, status, and description', async ({
  page,
  viewCarPage,
}) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.openHistory();

  await expect(page.getByTestId('car-history-table-header-type')).toHaveText('Type');
  await expect(page.getByTestId('car-history-table-header-reference')).toHaveText('Reference');
  await expect(page.getByTestId('car-history-table-header-dates')).toHaveText('Dates');
  await expect(page.getByTestId('car-history-table-header-provider')).toHaveText('Provider');
  await expect(page.getByTestId('car-history-table-header-amount')).toHaveText('Amount');
  await expect(page.getByTestId('car-history-table-header-status')).toHaveText('Status');
  await expect(page.getByTestId('car-history-table-header-description')).toHaveText('Description');
});

test('[CAR-VIEW-010] add claim opens the add claim modal', async ({ page, viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.openAddClaim();

  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByTestId('add-car-claim-form')).toBeVisible();
});

test('[CAR-VIEW-011] add claim modal is prefilled with the current date', async ({ viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.openAddClaim();

  await viewCarPage.claimDateInput.expectValue(todayIsoDate());
});

test('[CAR-VIEW-012] claim form shows required fields', async ({ viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.openAddClaim();

  await viewCarPage.claimDateInput.expectAttribute('required', '');
  await viewCarPage.claimDescriptionInput.expectAttribute('required', '');
  await viewCarPage.claimAmountInput.expectAttribute('required', '');
});

test('[CAR-VIEW-013] claim modal can be canceled without saving', async ({ viewCarPage }) => {
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.openAddClaim();
  await viewCarPage.fillClaim({ description: 'cancel me' });
  await viewCarPage.cancelClaim();

  await viewCarPage.historyDialog.expectHidden();
});

test('[CAR-VIEW-014] saving a valid claim adds a new claim record to history', async ({ viewCarPage }) => {
  const claim = uniqueClaimData();
  await viewCarPage.goto(KNOWN_CAR_IDS.electricRenault);

  await viewCarPage.openAddClaim();
  await viewCarPage.fillClaim(claim);
  await viewCarPage.submitClaim();

  await viewCarPage.openHistory();
  await viewCarPage.historyDialog.expectContainsText(claim.description);
});

test('[CAR-VIEW-015] back returns the user to the previous cars list context', async ({ page, carsPage, viewCarPage }) => {
  await carsPage.goto();

  await page.getByTestId(`view-car-${KNOWN_CAR_IDS.electricRenault}`).click();
  await expect(page).toHaveURL(new RegExp(`/cars/${KNOWN_CAR_IDS.electricRenault}/view$`));

  await viewCarPage.backButton.click();

  await expect(page).toHaveURL('/cars');
  await carsPage.heading.expectVisible();
});
