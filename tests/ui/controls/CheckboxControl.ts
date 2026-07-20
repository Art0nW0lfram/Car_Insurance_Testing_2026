import { expect } from '@playwright/test';

import { UiControl } from './UiControl';

export class CheckboxControl extends UiControl {
  async check() {
    await this.locator.check();
  }

  async uncheck() {
    await this.locator.uncheck();
  }

  async expectChecked() {
    await expect(this.locator).toBeChecked();
  }
}
