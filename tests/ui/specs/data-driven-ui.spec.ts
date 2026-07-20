import { test, expect } from '../fixtures/ui.fixtures'; // Pune '../' sau '../../' în funcție de unde ai pus fișierul
import { CAR_CATEGORIES } from '../../shared/data/test-data';

test.describe('Data-Driven Owner & Car UI Tests', () => {

  // Test Parametrizat: Rulează automat de 7 ori (pentru fiecare categorie)
  for (const category of CAR_CATEGORIES) {
    
    test(`should verify car category ${category} in UI @cars @medium`, async ({ ownerCarsPage, apiClient, apiOwner }) => {
      // Setup: Creăm mașina specific pentru categoria din buclă prin API
      const { buildApiCarData } = await import('../../shared/data/test-data');
      const carPayload = buildApiCarData(apiOwner.id, { category });
      const response = await apiClient.createCar(carPayload);
      const createdCar = await response.json();

      // Acțiune: Mergem pe pagina cu mașinile proprietarului creat
      await ownerCarsPage.goto(apiOwner.id, apiOwner.name);

      // Verificare: Căutăm mașina după VIN în tabel și verificăm dacă categoria apare corect
      const carRow = ownerCarsPage.rowByVin(createdCar.vin);
      await expect(carRow).toBeVisible();
      
      const expectedText = category === null ? '' : category;
      await expect(carRow).toContainText(expectedText);

      // Cleanup
      await apiClient.deleteCar(createdCar.id);
    });
  }
});