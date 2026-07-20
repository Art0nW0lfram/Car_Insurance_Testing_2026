import { test, expect } from '@playwright/test';
import { InsuranceApiClient } from '../client/insurance-api.client';
import { buildApiOwnerData, buildApiCarData, TEST_VINS } from '../../shared/data/test-data';

test.describe('API Workflow: Owner and Car Integration', () => {
  let apiClient: InsuranceApiClient;

  test.beforeEach(({ request }) => {
    apiClient = new InsuranceApiClient(request);
  });

  test('should validate end-to-end owner to car workflow without UI', async () => {
    // 1. Creare Proprietar prin API
    const ownerRes = await apiClient.createOwner(buildApiOwnerData());
    expect(ownerRes.status()).toBe(201);
    const owner = await ownerRes.json();

    // 2. Creare Mașină pentru el prin API
    const carRes = await apiClient.createCar(buildApiCarData(owner.id));
    expect(carRes.status()).toBe(201);
    const car = await carRes.json();

    // 3. Verificăm că baza de date le-a legat corect (owner_id este același)
    expect(car.owner_id).toBe(owner.id);

    // 4. Cleanup
    await apiClient.deleteCar(car.id);
    await apiClient.deleteOwner(owner.id);
  });

  // Test Parametrizat pentru VIN-uri valide/invalide
  for (const testCase of TEST_VINS) {
    test(`should handle VIN validation through API: ${testCase.description}`, async () => {
      const ownerRes = await apiClient.createOwner(buildApiOwnerData());
      const owner = await ownerRes.json();

      const carPayload = buildApiCarData(owner.id, { vin: testCase.vin });
      const carRes = await apiClient.createCar(carPayload);

      // Verificăm cum răspunde API-ul
      if (testCase.isValid) {
        expect(carRes.status()).toBe(201); // 201 Created (Valid)
        const car = await carRes.json();
        await apiClient.deleteCar(car.id);
      } else {
        expect(carRes.status()).not.toBe(201); // Eroare (ex: 400 Bad Request pentru VIN invalid)
      }

      await apiClient.deleteOwner(owner.id);
    });
  }
});