import { test, expect } from '../../fixtures';
import { KNOWN_CAR_IDS, KNOWN_OWNER_IDS, uniqueCarData } from '../../../shared/data';

test('[OWN-CARS-001] owner cars page opens for a selected owner', async ({ page, ownerCarsPage }) => {
  await ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars");

  await expect(page.getByRole('heading', { name: "Alex Rider's Cars" })).toBeVisible();
});

test('[OWN-CARS-002] owner email is displayed under the heading', async ({ page, ownerCarsPage }) => {
  await ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars");

  await expect(page.getByText('alex@example.com')).toBeVisible();
});

test('[OWN-CARS-003] back button returns to the owners list', async ({ page, ownerCarsPage }) => {
  await ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars");

  await ownerCarsPage.backButton.click();

  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading', { name: 'Owners' })).toBeVisible();
});

test('[OWN-CARS-004] add car opens the add car form for the selected owner', async ({ page, ownerCarsPage }) => {
  await ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars");

  await ownerCarsPage.openAddCar();

  await expect(page).toHaveURL(`/cars/add?owner_id=${KNOWN_OWNER_IDS.alex}`);
  await expect(page.getByRole('heading', { name: 'Add Car' })).toBeVisible();
});

test('[OWN-CARS-005] cars table shows expected columns', async ({ page, ownerCarsPage }) => {
  await ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars");

  await expect(page.getByTestId('owner-cars-table-header-vin')).toHaveText('VIN');
  await expect(page.getByTestId('owner-cars-table-header-make')).toHaveText('Make');
  await expect(page.getByTestId('owner-cars-table-header-model')).toHaveText('Model');
  await expect(page.getByTestId('owner-cars-table-header-year_of_manufacture')).toHaveText('Year');
  await expect(page.getByTestId('owner-cars-table-header-power')).toHaveText('Power');
  await expect(page.getByTestId('owner-cars-table-header-cc')).toHaveText('CC');
  await expect(page.getByTestId('owner-cars-table-header-category')).toContainText('Emission category');
  await expect(page.getByTestId('owner-cars-table-header-actions')).toHaveText('Actions');
});

test('[OWN-CARS-006] view more opens the selected car details page', async ({ page, ownerCarsPage }) => {
  await ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars");

  await ownerCarsPage.openViewCar(KNOWN_CAR_IDS.alexBmw);

  await expect(page).toHaveURL(new RegExp(`/cars/${KNOWN_CAR_IDS.alexBmw}/view$`));
  await expect(page.getByRole('heading', { name: 'View Car' })).toBeVisible();
});

test('[OWN-CARS-007] table supports cars with missing make or model values', async ({ page, ownerCarsPage }) => {
  await ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars");

  const rows = ownerCarsPage.rows;
  const blankMakeOrModelRow = rows.filter({
    has: page.locator('td').filter({ hasText: /^$/ }),
  });

  test.skip(
    (await blankMakeOrModelRow.count()) === 0,
    'Current environment does not have an owner-car row with blank make or model values.',
  );

  await expect(blankMakeOrModelRow.first()).toBeVisible();
});

test('[OWN-CARS-008] table shows multiple cars for the same owner', async ({ ownerCarsPage }) => {
  await ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars");

  await expect(ownerCarsPage.rows).toHaveCount(2);
});

test('[OWN-CARS-009] newly added car appears in the selected owner list', async ({
  page,
  ownerCarsPage,
  addCarPage,
}) => {
  const car = uniqueCarData();
  await ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars");

  await ownerCarsPage.openAddCar();
  await addCarPage.fillForm({
    vin: car.vin,
    make: car.make,
    model: car.model,
    year: car.year,
    power: car.power,
    cc: car.cc,
    category: 'EURO6',
  });
  await addCarPage.submit();

  await expect(page).toHaveURL(new RegExp(`/owners/${KNOWN_OWNER_IDS.alex}/cars$`));
  await expect(page.getByText(car.vin)).toBeVisible();
});
