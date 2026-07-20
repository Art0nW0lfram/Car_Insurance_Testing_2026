import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class ViewCarPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get heading() {
    return this.elementByRole('heading', { name: 'View Car' });
  }

  get addClaimButton() {
    return this.buttonByTestId('add-claim-button');
  }

  get seeHistoryButton() {
    return this.buttonByTestId('see-history-button');
  }

  get addPolicyButton() {
    return this.buttonByTestId('add-policy-button');
  }

  get backButton() {
    return this.buttonByTestId('back-button');
  }

  get historyDialog() {
    return this.elementByRole('dialog');
  }

  get claimDateInput() {
    return this.inputByTestId('claim_date-input');
  }

  get claimDescriptionInput() {
    return this.inputByTestId('description-input');
  }

  get claimAmountInput() {
    return this.inputByTestId('amount-input');
  }

  get claimCancelButton() {
    return this.buttonByTestId('add-claim-modal-secondary');
  }

  get claimSaveButton() {
    return this.buttonByTestId('add-claim-modal-primary');
  }

  async goto(carId: string) {
    await this.page.goto(`/cars/${carId}/view`);
    await this.expectLoaded();
  }

  async expectLoaded() {
    await expect(this.heading.locator).toBeVisible();
  }

  async openHistory() {
    await this.seeHistoryButton.click();
    await this.historyDialog.expectVisible();
  }

  async closeHistoryWithCancel() {
    await this.buttonByTestId('history-modal-secondary').click();
  }

  async openAddClaim() {
    await this.addClaimButton.click();
    await expect(this.page.getByRole('dialog')).toBeVisible();
  }

  async fillClaim(data: { description?: string; amount?: string }) {
    if (data.description !== undefined) {
      await this.claimDescriptionInput.fill(data.description);
    }

    if (data.amount !== undefined) {
      await this.claimAmountInput.fill(data.amount);
    }
  }

  async submitClaim() {
    await this.claimSaveButton.click();
  }

  async cancelClaim() {
    await this.claimCancelButton.click();
  }

  async expectHistoryContains(text: string) {
    await expect(this.historyDialog.locator).toContainText(text);
  }
}
