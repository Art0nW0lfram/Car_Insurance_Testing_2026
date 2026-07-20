import { test, expect } from '../fixtures/ui.fixtures';

test.describe('TC4: Add Car Workflow', () => {

  test('verify add car button absence in general cars tab @cars', async ({ carsPage, page }) => {
    await carsPage.goto();
    await carsPage.heading.expectVisible();
    await expect(page.getByTestId('add-car-button')).not.toBeVisible();
  });

  test('verify add car interface from owner profile @cars', async ({ ownerCarsPage, addCarPage, apiOwner }) => {
    await ownerCarsPage.goto(apiOwner.id, apiOwner.name);
    await ownerCarsPage.addCarButton.expectVisible();
    
    await ownerCarsPage.openAddCar();
    await addCarPage.heading.expectVisible();
    await addCarPage.vinInput.expectVisible();
    await addCarPage.makeInput.expectVisible();
    await addCarPage.modelInput.expectVisible();
  });

  test('verify general error on invalid car data @cars @negative', async ({ ownerCarsPage, addCarPage, apiOwner, page }) => {
    await ownerCarsPage.goto(apiOwner.id, apiOwner.name);
    await ownerCarsPage.openAddCar();
    
    await addCarPage.fillForm({
      vin: 'SHORT-VIN',
      make: 'Dacia',
      model: 'Logan',
      year: '2020',
      category: 'EURO6',
      cc: '1500',
      power: '90'
    });
    
    await addCarPage.submit();
    
    const errorMessage = page.getByText('Could not create car', { exact: false });
    await expect(errorMessage).toBeVisible();
  });

  test('create car with valid data @cars @smoke', async ({ ownerCarsPage, addCarPage, apiOwner }) => {
    await ownerCarsPage.goto(apiOwner.id, apiOwner.name);
    await ownerCarsPage.openAddCar();
    
    await addCarPage.fillForm({
      vin: 'JTDBR32E721234567',
      make: 'Dacia',
      model: 'Logan',
      year: '2020',
      category: 'EURO6',
      cc: '1500',
      power: '90'
    });
    
    await addCarPage.submit();
    
    await ownerCarsPage.heading.expectVisible();
  });
});