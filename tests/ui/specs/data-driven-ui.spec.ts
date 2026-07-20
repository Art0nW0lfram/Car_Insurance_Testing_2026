import { test, expect } from '../fixtures/ui.fixtures';
import { CAR_CATEGORIES, buildApiCarData } from '../../shared/data/test-data';

test.describe('Data-Driven Owner & Car UI Tests', () => {

for (const category of CAR_CATEGORIES as unknown as any[]) {
    
    test(`should verify car category ${category ?? 'NONE'} in UI @cars @medium`, async ({ 
      ownerCarsPage, 
      apiClient, 
      apiOwner 
    }) => {
      
      const carPayload = buildApiCarData(apiOwner.id, { category });
      
      const response = await apiClient.createCar(carPayload);
      expect(response.status()).toBe(201);
      
      const createdCar = await response.json();

      await ownerCarsPage.goto(apiOwner.id, apiOwner.name);

      const carRow = ownerCarsPage.rowByVin(createdCar.vin);
      await expect(carRow).toBeVisible();
      
      const expectedText = category === null ? '' : category;
      await expect(carRow).toContainText(expectedText);

      await apiClient.deleteCar(createdCar.id);
    });
  }
});