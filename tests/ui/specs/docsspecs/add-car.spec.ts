import { test, expect } from '../../fixtures';
import { KNOWN_OWNER_IDS, uniqueCarData } from '../../../shared/data';

test('[CAR-ADD-001] add car page loads successfully', async ({ addCarPage }) => {
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  await addCarPage.ownerIdInput.expectVisible();
  await addCarPage.vinInput.expectVisible();
  await addCarPage.makeInput.expectVisible();
  await addCarPage.modelInput.expectVisible();
  await addCarPage.yearInput.expectVisible();
  await addCarPage.powerInput.expectVisible();
  await addCarPage.ccInput.expectVisible();
  await addCarPage.categorySelect.expectVisible();
});

test('[CAR-ADD-002] owner ID is prefilled from the selected owner', async ({ addCarPage }) => {
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  await addCarPage.ownerIdInput.expectValue(KNOWN_OWNER_IDS.alex);
});

test('[CAR-ADD-003] owner ID is read-only', async ({ addCarPage }) => {
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  await addCarPage.ownerIdInput.expectDisabled();
});

test('[CAR-ADD-004] create car with valid required data', async ({ page, addCarPage }) => {
  const car = uniqueCarData();
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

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

  await expect(page).not.toHaveURL(`/cars/add?owner_id=${KNOWN_OWNER_IDS.alex}`);
  await expect(page.getByText(car.vin)).toBeVisible();
});

test('[CAR-ADD-005] cancel closes the form without saving', async ({ page, addCarPage }) => {
  const car = uniqueCarData();
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  await addCarPage.fillForm({
    vin: car.vin,
    make: car.make,
    model: car.model,
    year: car.year,
    power: car.power,
    cc: car.cc,
    category: 'EURO5',
  });
  await addCarPage.cancel();

  await expect(page).toHaveURL(new RegExp(`/owners/${KNOWN_OWNER_IDS.alex}/cars$|/cars$`));
  await expect(page.getByText(car.vin)).toHaveCount(0);
});

test('[CAR-ADD-006] VIN is required', async ({ page, addCarPage }) => {
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  await addCarPage.fillForm({
    year: '2024',
    power: '123',
    cc: '2000',
    category: 'EURO6',
  });
  await addCarPage.submit();

  await expect(page).toHaveURL(`/cars/add?owner_id=${KNOWN_OWNER_IDS.alex}`);
  await addCarPage.vinInput.expectInvalid();
});

test('[CAR-ADD-007] year of manufacture is required', async ({ page, addCarPage }) => {
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  await addCarPage.fillForm({
    vin: 'JTDBR32E720012345',
    power: '123',
    cc: '2000',
    category: 'EURO6',
  });
  await addCarPage.submit();

  await expect(page).toHaveURL(`/cars/add?owner_id=${KNOWN_OWNER_IDS.alex}`);
  await addCarPage.yearInput.expectInvalid();
});

test('[CAR-ADD-008] power is required', async ({ page, addCarPage }) => {
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  await addCarPage.fillForm({
    vin: 'JTDBR32E720012345',
    year: '2024',
    cc: '2000',
    category: 'EURO6',
  });
  await addCarPage.submit();

  await expect(page).toHaveURL(`/cars/add?owner_id=${KNOWN_OWNER_IDS.alex}`);
  await addCarPage.powerInput.expectInvalid();
});

test('[CAR-ADD-009] CC is required', async ({ page, addCarPage }) => {
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  await addCarPage.fillForm({
    vin: 'JTDBR32E720012345',
    year: '2024',
    power: '123',
    category: 'EURO6',
  });
  await addCarPage.submit();

  await expect(page).toHaveURL(`/cars/add?owner_id=${KNOWN_OWNER_IDS.alex}`);
  await addCarPage.ccInput.expectInvalid();
});

test('[CAR-ADD-010] emission category can be selected from the dropdown', async ({ addCarPage }) => {
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  await addCarPage.categorySelect.expectOptions([
    'Select emission category',
    'EURO3',
    'EURO4',
    'EURO5',
    'EURO6',
    'HYBRID',
    'ELECTRIC',
  ]);
});

test('[CAR-ADD-011] make and model can be left empty if the business rule allows optional values', async ({
  page,
  addCarPage,
}) => {
  const car = uniqueCarData();
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  await addCarPage.fillForm({
    vin: car.vin,
    year: car.year,
    power: car.power,
    cc: car.cc,
    category: 'HYBRID',
  });
  await addCarPage.submit();

  await expect(page).not.toHaveURL(`/cars/add?owner_id=${KNOWN_OWNER_IDS.alex}`);
  await expect(page.getByText(car.vin)).toBeVisible();
});

test('[CAR-ADD-012] VIN field supports alphanumeric values', async ({ page, addCarPage }) => {
  await addCarPage.goto(KNOWN_OWNER_IDS.alex);

  const vin = 'JTDBR32E720012345';
  await addCarPage.fillForm({
    vin,
    make: 'Toyota',
    model: 'Corolla',
    year: '2024',
    power: '123',
    cc: '2000',
    category: 'EURO6',
  });
  await addCarPage.submit();

  await expect(page).not.toHaveURL(`/cars/add?owner_id=${KNOWN_OWNER_IDS.alex}`);
  await expect(page.getByText(vin)).toBeVisible();
});
