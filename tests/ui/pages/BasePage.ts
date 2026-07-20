import { type Page } from '@playwright/test';

import { NavigationBar } from './NavigationBar';
import { ButtonControl } from '../controls/ButtonControl';
import { CheckboxControl } from '../controls/CheckboxControl';
import { InputControl } from '../controls/InputControl';
import { LinkControl } from '../controls/LinkControl';
import { SelectControl } from '../controls/SelectControl';
import { UiControl } from '../controls/UiControl';

export abstract class BasePage {
  readonly nav: NavigationBar;

  constructor(protected readonly page: Page) {
    this.nav = new NavigationBar(page);
  }

  async bodyBackgroundColor() {
    return this.page.locator('body').evaluate((element) => getComputedStyle(element).backgroundColor);
  }

  protected elementByTestId(testId: string) {
    return new UiControl(this.page.getByTestId(testId));
  }

  protected elementByRole(role: Parameters<Page['getByRole']>[0], options?: Parameters<Page['getByRole']>[1]) {
    return new UiControl(this.page.getByRole(role, options));
  }

  protected buttonByTestId(testId: string) {
    return new ButtonControl(this.page.getByTestId(testId));
  }

  protected linkByTestId(testId: string) {
    return new LinkControl(this.page.getByTestId(testId));
  }

  protected inputByTestId(testId: string) {
    return new InputControl(this.page.getByTestId(testId));
  }

  protected selectByTestId(testId: string) {
    return new SelectControl(this.page.getByTestId(testId));
  }

  protected checkboxByTestId(testId: string) {
    return new CheckboxControl(this.page.getByTestId(testId));
  }
}
