import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class AboutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get heading() {
    return this.elementByRole('heading', { name: 'About Our Car Policy Services' });
  }

  get introDescription() {
    return this.elementByTestId('about-header-description');
  }

  get offerList() {
    return this.elementByTestId('about-features-list-list');
  }

  get whyChooseUsDescription() {
    return this.elementByTestId('about-why-choose-us-description');
  }

  get commitmentDescription() {
    return this.elementByTestId('about-commitment-description');
  }

  async goto() {
    await this.page.goto('/about');
    await this.expectLoaded();
  }

  async expectLoaded() {
    await expect(this.heading.locator).toBeVisible();
  }
}
