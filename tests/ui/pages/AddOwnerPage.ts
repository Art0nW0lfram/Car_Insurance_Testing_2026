import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

type OwnerFormData = {
  name?: string;
  birthdate?: string;
  licenseYear?: string;
  category?: string;
  email?: string;
};

export class AddOwnerPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get heading() {
    return this.elementByRole('heading', { name: 'Add Owner' });
  }

  get nameInput() {
    return this.inputByTestId('name-input');
  }

  get birthdateInput() {
    return this.inputByTestId('birthdate-input');
  }

  get licenseYearInput() {
    return this.inputByTestId('year_of_driver_license-input');
  }

  get categorySelect() {
    return this.selectByTestId('driver_license_cat-select');
  }

  get emailInput() {
    return this.inputByTestId('email-input');
  }

  get createButton() {
    return this.buttonByTestId('create-owner-button');
  }

  get cancelButton() {
    return this.buttonByTestId('cancel-owner-button');
  }

  get licenseYearError() {
    return this.elementByTestId('year_of_driver_license-input-error');
  }

  async goto() {
    await this.page.goto('/owners/add');
    await this.expectLoaded();
  }

  async expectLoaded() {
    await expect(this.heading.locator).toBeVisible();
  }

  async fillForm(data: OwnerFormData) {
    if (data.name !== undefined) {
      await this.nameInput.fill(data.name);
    }

    if (data.birthdate !== undefined) {
      await this.birthdateInput.fill(data.birthdate);
    }

    if (data.licenseYear !== undefined) {
      await this.licenseYearInput.fill(data.licenseYear);
    }

    if (data.category !== undefined) {
      await this.categorySelect.selectOption(data.category);
    }

    if (data.email !== undefined) {
      await this.emailInput.fill(data.email);
    }
  }

  async selectCategory(category: string) {
    await this.categorySelect.selectOption(category);
  }

  async submit() {
    await this.createButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}
