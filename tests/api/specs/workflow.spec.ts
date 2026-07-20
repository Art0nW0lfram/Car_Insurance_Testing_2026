import { test, expect } from '@playwright/test';
import { InsuranceApiClient } from '../client/insurance-api.client';
import { buildApiOwnerData, buildApiCarData, TEST_VINS } from '../../shared/data/test-data';

test.describe('API Workflow: Owner and Car Integration', () => {
  let apiClient: InsuranceApiClient;

  test.beforeEach(({ request }) => {
    apiClient = new InsuranceApiClient(request);
  });

  test('should validate end-to-end owner to car workflow without UI', async () => {
    const ownerRes = await apiClient.createOwner(buildApiOwnerData());
    expect(ownerRes.status()).toBe(201);
    const owner = await ownerRes.json();

    const carRes = await apiClient.createCar(buildApiCarData(owner.id));
    expect(carRes.status()).toBe(201);
    const car = await carRes.json();

    expect(car.owner_id).toBe(owner.id);

    await apiClient.deleteCar(car.id);
    await apiClient.deleteOwner(owner.id);
  });

  for (const testCase of TEST_VINS) {
    test(`should handle VIN validation through API: ${testCase.description}`, async () => {
      const ownerRes = await apiClient.createOwner(buildApiOwnerData());
      const owner = await ownerRes.json();

      const carPayload = buildApiCarData(owner.id, { vin: testCase.vin });
      const carRes = await apiClient.createCar(carPayload);

      if (testCase.isValid) {
        expect(carRes.status()).toBe(201);
        const car = await carRes.json();
        await apiClient.deleteCar(car.id);
      } else {
        expect(carRes.status()).not.toBe(201);
      }

      await apiClient.deleteOwner(owner.id);
    });
  }
});