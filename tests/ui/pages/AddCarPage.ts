import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

type CarFormData = {
  vin?: string;
  make?: string;
  model?: string;
  year?: string;
  power?: string;
  cc?: string;
  category?: string;
};

export class AddCarPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get heading() {
    return this.elementByRole('heading', { name: 'Add Car' });
  }

  get ownerIdInput() {
    return this.inputByTestId('owner_id-input');
  }

  get vinInput() {
    return this.inputByTestId('vin-input');
  }

  get makeInput() {
    return this.inputByTestId('make-input');
  }

  get modelInput() {
    return this.inputByTestId('model-input');
  }

  get yearInput() {
    return this.inputByTestId('year_of_manufacture-input');
  }

  get powerInput() {
    return this.inputByTestId('power-input');
  }

  get ccInput() {
    return this.inputByTestId('cc-input');
  }

  get categorySelect() {
    return this.selectByTestId('category-select');
  }

  get createButton() {
    return this.buttonByTestId('create-car-button');
  }

  get cancelButton() {
    return this.buttonByTestId('cancel-car-button');
  }

  async goto(ownerId: string) {
    await this.page.goto(`/cars/add?owner_id=${ownerId}`);
    await this.expectLoaded();
  }

  async expectLoaded() {
    await expect(this.heading.locator).toBeVisible();
  }

  async fillForm(data: CarFormData) {
    if (data.vin !== undefined) {
      await this.vinInput.fill(data.vin);
    }

    if (data.make !== undefined) {
      await this.makeInput.fill(data.make);
    }

    if (data.model !== undefined) {
      await this.modelInput.fill(data.model);
    }

    if (data.year !== undefined) {
      await this.yearInput.fill(data.year);
    }

    if (data.power !== undefined) {
      await this.powerInput.fill(data.power);
    }

    if (data.cc !== undefined) {
      await this.ccInput.fill(data.cc);
    }

    if (data.category !== undefined) {
      await this.categorySelect.selectOption(data.category);
    }
  }

  async submit() {
    await this.createButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}
