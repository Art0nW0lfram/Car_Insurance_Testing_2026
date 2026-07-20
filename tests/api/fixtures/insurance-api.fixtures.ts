import { test as base, expect } from '@playwright/test';

import { InsuranceApiClient, type CarCreatePayload, type OwnerCreatePayload } from '../client/insurance-api.client';

type ApiFixtures = {
  api: InsuranceApiClient;
  createTempOwner: (overrides?: Partial<OwnerCreatePayload>) => Promise<{ id: string; email: string }>;
  createTempCar: (
    ownerId: string,
    overrides?: Partial<Omit<CarCreatePayload, 'owner_id'>>,
  ) => Promise<{ id: string; vin: string }>;
};

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    await use(new InsuranceApiClient(request));
  },

  createTempOwner: async ({ api }, use) => {
    const createdOwnerIds: string[] = [];

    await use(async (overrides = {}) => {
      const email = overrides.email ?? `api.owner.${Date.now()}@example.com`;
      const payload: OwnerCreatePayload = {
        name: 'Api Owner',
        birthdate: '1992-06-29',
        year_of_driver_license: 2012,
        driver_license_cat: 'B',
        email,
        ...overrides,
      };

      const response = await api.createOwner(payload);
      expect(response.status()).toBe(201);
      const body = await response.json();
      createdOwnerIds.push(body.id);
      return { id: body.id as string, email };
    });

    for (const ownerId of createdOwnerIds.reverse()) {
      await api.deleteOwner(ownerId);
    }
  },

  createTempCar: async ({ api }, use) => {
    const createdCarIds: string[] = [];

    await use(async (ownerId, overrides = {}) => {
      const suffix = String(Date.now()).slice(-6);
      const vin = overrides.vin ?? `JTDBR32E72${suffix}`.slice(0, 16);
      const payload: CarCreatePayload = {
        vin,
        make: 'Toyota',
        model: 'Corolla',
        year_of_manufacture: 2024,
        category: 'EURO6',
        cc: 1800,
        power: 120,
        owner_id: ownerId,
        ...overrides,
      };

      const response = await api.createCar(payload);
      expect(response.status()).toBe(201);
      const body = await response.json();
      createdCarIds.push(body.id);
      return { id: body.id as string, vin };
    });

    for (const carId of createdCarIds.reverse()) {
      await api.deleteCar(carId);
    }
  },
});

export { expect };
