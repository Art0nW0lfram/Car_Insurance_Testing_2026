import { expect, type Locator, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class OwnersPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get heading() {
    return this.elementByRole('heading', { name: 'Owners' });
  }

  get table() {
    return this.elementByTestId('owners-table');
  }

  get addOwnerButton() {
    return this.buttonByTestId('add-owner-button');
  }

  get driverCategoryFilterButton() {
    return this.buttonByTestId('owners-table-filter-driver_license_cat');
  }

  get driverCategoryDialog() {
    return this.elementByRole('dialog');
  }

  get pageSizeSelect() {
    return this.selectByTestId('owners-table-page-size');
  }

  get nextPageButton() {
    return this.buttonByTestId('owners-table-next-page');
  }

  get previousPageButton() {
    return this.buttonByTestId('owners-table-previous-page');
  }

  get pagination() {
    return this.elementByTestId('owners-table-pagination');
  }

  get rows() {
    return this.page.locator('[data-testid^="owners-table-row-"]');
  }

  async goto() {
    await this.page.goto('/');
    await this.expectLoaded();
  }

  async expectLoaded() {
    await expect(this.heading.locator).toBeVisible();
    await this.page.waitForFunction(() => !document.body.innerText.includes('Loading owners...'));
  }

  rowByName(name: string) {
    return this.rows.filter({ hasText: name }).first();
  }

  async openAddOwner() {
    await this.addOwnerButton.click();
  }

  async openOwnerCarsFromRow(name: string) {
    await this.rowByName(name).click();
  }

  async openOwnerCarsFromAction(name: string) {
    await this.rowByName(name).getByRole('button', { name: 'View cars' }).click();
  }

  async openDriverCategoryFilter() {
    await this.driverCategoryFilterButton.click();
    await this.driverCategoryDialog.expectVisible();
  }

  driverCategoryOption(value: 'Select all' | 'A' | 'B' | 'C' | 'D' | 'E' | 'NONE') {
    const suffix = value === 'Select all' ? 'select-all' : `option-${value}`;
    return this.checkboxByTestId(`owners-table-filter-driver_license_cat-multiselect-${suffix}`);
  }

  get driverCategoryCloseButton() {
    return this.buttonByTestId('owners-table-filter-driver_license_cat-close');
  }

  async rowsData() {
    return this.rows.evaluateAll((elements) =>
      elements.map((row) =>
        Array.from(row.querySelectorAll('td')).map((cell) => cell.textContent?.trim() ?? ''),
      ),
    );
  }

  async firstRowCells() {
    return this.rowCells(this.rows.first());
  }

  async rowCells(row: Locator) {
    return (await row.locator('td').allInnerTexts()).map((text) => text.trim());
  }

  async waitForTableUpdate(action: () => Promise<void>) {
    const responsePromise = this.page.waitForResponse(
      (res) => res.url().includes('/api/owners') && res.request().method() === 'GET'
    );
    await action();
    await responsePromise;
  }

  // Filtrare tabel după categorii
  async filterByLicenseCategories(categories: Array<'A' | 'B' | 'C' | 'D' | 'E' | 'NONE'>) {
    await this.driverCategoryFilterButton.click();
    await this.driverCategoryDialog.locator.waitFor({ state: 'visible' });

    const selectAllCheckbox = this.driverCategoryOption('Select all').locator;
    if (await selectAllCheckbox.isChecked()) {
        await selectAllCheckbox.uncheck();
    }

    for (const cat of categories) {
      await this.driverCategoryOption(cat).locator.check();
    }

    await this.waitForTableUpdate(async () => {
      await this.driverCategoryCloseButton.click();
    });
  }

  // Schimbă numărul de rezultate pe pagină
  async changePageSize(size: '10' | '20' | '50') {
    await this.waitForTableUpdate(async () => {
      await this.pageSizeSelect.selectOption(size);
    });
  }

  // Navigare pagini
  async goToNextPage() {
    await this.waitForTableUpdate(async () => {
      await this.nextPageButton.click();
    });
  }

  async goToPreviousPage() {
    await this.waitForTableUpdate(async () => {
      await this.previousPageButton.click();
    });
  }
}
