import { Given, Then, When } from '@cucumber/cucumber';

import { CustomWorld } from '../support/world';

Given('I open the about page', async function (this: CustomWorld) {
  await this.aboutPage.goto();
});

Given('I open the owners page', async function (this: CustomWorld) {
  await this.ownersPage.goto();
});

When('I use the top navigation to go to the owners page', async function (this: CustomWorld) {
  await this.aboutPage.nav.goToOwners();
});

When('I use the top navigation to go to the cars page', async function (this: CustomWorld) {
  await this.ownersPage.nav.goToCars();
});

When('I toggle dark mode from the navigation', async function (this: CustomWorld) {
  await this.ownersPage.nav.toggleTheme();
});

Then('the owners page should be visible', async function (this: CustomWorld) {
  await this.ownersPage.heading.expectVisible();
});

Then('the cars page should be visible', async function (this: CustomWorld) {
  await this.carsPage.heading.expectVisible();
});

