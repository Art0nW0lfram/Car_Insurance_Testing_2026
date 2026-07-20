import { expect, type Page } from '@playwright/test';

import { ButtonControl } from '../controls/ButtonControl';
import { LinkControl } from '../controls/LinkControl';
import { UiControl } from '../controls/UiControl';

export class NavigationBar {
  constructor(private readonly page: Page) {}

  get logo() {
    return new UiControl(this.page.getByTestId('navbar-logo'));
  }

  get ownersLink() {
    return new LinkControl(this.page.getByTestId('navbar-item-owners-link'));
  }

  get carsLink() {
    return new LinkControl(this.page.getByTestId('navbar-item-cars-link'));
  }

  get aboutLink() {
    return new LinkControl(this.page.getByTestId('navbar-item-about-link'));
  }

  get themeToggle() {
    return new ButtonControl(this.page.getByTestId('navbar-theme-toggle'));
  }

  async expectVisible() {
    await expect(this.logo.locator).toHaveText('Car Policy');
    await this.ownersLink.expectVisible();
    await this.carsLink.expectVisible();
    await this.aboutLink.expectVisible();
  }

  async goToOwners() {
    await this.ownersLink.click();
  }

  async goToCars() {
    await this.carsLink.click();
  }

  async goToAbout() {
    await this.aboutLink.click();
  }

  async toggleTheme() {
    await this.themeToggle.click();
  }
}
