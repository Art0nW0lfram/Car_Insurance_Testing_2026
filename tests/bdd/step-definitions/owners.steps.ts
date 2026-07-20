import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { CustomWorld } from '../support/world';

When('I filter owners by driver category {string}', async function (this: CustomWorld, category: string) {
  this.ownerRowCountBeforeFilter = await this.ownersPage.rows.count();
  await this.ownersPage.openDriverCategoryFilter();
  await this.ownersPage.driverCategoryOption(category as 'A' | 'B' | 'C' | 'D' | 'E' | 'NONE').check();
});

Then(
  'only owners with driver category {string} should be visible',
  async function (this: CustomWorld, category: string) {
    await expect.poll(async () => this.ownersPage.rows.count()).toBeGreaterThan(0);
    const rows = await this.ownersPage.rowsData();
    expect(rows.every((row) => row[3] === category)).toBe(true);
  },
);

