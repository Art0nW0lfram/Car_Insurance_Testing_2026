import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { UiControl } from '../controls/UiControl';

export class OwnerCarsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get heading() {
    return new UiControl(this.page.getByRole('heading', { name: 'Owner Cars' }));
  }

  get backButton() {
    return this.buttonByTestId('back-to-owners-button');
  }

  get addCarButton() {
    return this.buttonByTestId('add-owner-car-button');
  }

  get rows() {
    return this.page.locator('[data-testid^="owner-cars-table-row-"]');
  }

  async goto(ownerId: string, heading: string) {
    await this.page.goto(`/owners/${ownerId}/cars`);
    await this.expectLoaded(heading);
  }

  async expectLoaded(heading: string) {
    await expect(this.elementByRole('heading', { name: heading }).locator).toBeVisible();
  }

  rowByVin(vin: string) {
    return this.rows.filter({ hasText: vin }).first();
  }

  async openAddCar() {
    await this.addCarButton.click();
  }

  async openViewCar(carId: string) {
    await this.buttonByTestId(`view-owner-car-${carId}`).click();
  }

  async rowsData() {
    return this.rows.evaluateAll((elements) =>
      elements.map((row) =>
        Array.from(row.querySelectorAll('td')).map((cell) => cell.textContent?.trim() ?? ''),
      ),
    );
  }
}