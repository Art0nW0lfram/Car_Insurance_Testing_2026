import { Given, Then, When } from '@cucumber/cucumber';

import { CustomWorld } from '../support/world';

Given('I open the add owner page', async function (this: CustomWorld) {
  await this.addOwnerPage.goto();
});

When('I fill the add owner form with invalid license year data', async function (this: CustomWorld) {
  await this.addOwnerPage.fillForm({
    name: 'BDD Invalid Owner',
    birthdate: '1992-06-29',
    licenseYear: '1990',
    category: 'B',
    email: 'bdd.invalid.owner@example.com',
  });
});

When('I submit the add owner form', async function (this: CustomWorld) {
  await this.addOwnerPage.submit();
});

Then('the add owner form should be visible', async function (this: CustomWorld) {
  await this.addOwnerPage.heading.expectVisible();
  await this.addOwnerPage.nameInput.expectVisible();
  await this.addOwnerPage.birthdateInput.expectVisible();
  await this.addOwnerPage.licenseYearInput.expectVisible();
  await this.addOwnerPage.categorySelect.expectVisible();
  await this.addOwnerPage.emailInput.expectVisible();
  await this.addOwnerPage.createButton.expectVisible();
  await this.addOwnerPage.cancelButton.expectVisible();
});

Then(
  'the license year validation message should be {string}',
  async function (this: CustomWorld, message: string) {
    await this.addOwnerPage.licenseYearError.expectText(message);
  },
);

