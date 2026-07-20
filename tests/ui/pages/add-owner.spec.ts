import { Page, expect } from '@playwright/test';

export class AddOwnerPage {
  constructor(public readonly page: Page) {}

  // Locators
  readonly nameInput = this.page.getByTestId('name-input');
  readonly birthdateInput = this.page.getByTestId('birthdate-input');
  readonly licenseYearInput = this.page.getByTestId('year_of_driver_license-input');
  readonly licenseCategorySelect = this.page.getByTestId('driver_license_cat-select');
  readonly emailInput = this.page.getByTestId('email-input');
  readonly createButton = this.page.getByTestId('create-owner-button');

  // Obiect pentru gestionarea Modalului de eroare
  readonly errorModal = {
    expectVisible: async (title: string) => {
      await expect(this.page.getByRole('heading', { name: title })).toBeVisible();
    },
    close: async () => {
      await this.page.getByRole('button', { name: 'OK' }).click();
    }
  };

  // Actions
  async expectLoaded() {
    await expect(this.page.getByRole('heading', { name: 'Add Owner' })).toBeVisible();
  }

  async fillForm(data: { name: string, birthdate: string, licenseYear: string, licenseCategory: string, email: string }) {
    await this.nameInput.fill(data.name);
    await this.birthdateInput.fill(data.birthdate);
    await this.licenseYearInput.fill(data.licenseYear);
    await this.licenseCategorySelect.selectOption(data.licenseCategory);
    await this.emailInput.fill(data.email);
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async submit() {
    await this.createButton.click();
  }
}