import { test as base, expect } from '@playwright/test';
import { AboutPage, AddCarPage, AddOwnerPage, CarsPage, OwnersPage, OwnerCarsPage, ViewCarPage } from '../pages';
import { InsuranceApiClient, type OwnerCreatePayload, type CarCreatePayload } from '../../api/client/insurance-api.client'; 
import { buildApiOwnerData, buildApiCarData } from '../../shared/data/test-data'; 

type UiFixtures = {
  aboutPage: AboutPage;
  addCarPage: AddCarPage;
  addOwnerPage: AddOwnerPage;
  carsPage: CarsPage;
  ownerCarsPage: OwnerCarsPage;
  ownersPage: OwnersPage;
  viewCarPage: ViewCarPage;
  apiClient: InsuranceApiClient; 
  apiOwner: OwnerCreatePayload & { id: string }; 
  apiCar: CarCreatePayload & { id: string }; // NOU
};

export const test = base.extend<UiFixtures>({
  aboutPage: async ({ page }, use) => await use(new AboutPage(page)),
  addCarPage: async ({ page }, use) => await use(new AddCarPage(page)),
  addOwnerPage: async ({ page }, use) => await use(new AddOwnerPage(page)),
  carsPage: async ({ page }, use) => await use(new CarsPage(page)),
  ownerCarsPage: async ({ page }, use) => await use(new OwnerCarsPage(page)),
  ownersPage: async ({ page }, use) => await use(new OwnersPage(page)),
  viewCarPage: async ({ page }, use) => await use(new ViewCarPage(page)),

  apiClient: async ({ request }, use) => {
    await use(new InsuranceApiClient(request));
  },

  apiOwner: async ({ apiClient }, use) => {
    const payload = buildApiOwnerData();
    const response = await apiClient.createOwner(payload);
    expect(response.status()).toBe(201);
    const createdOwner = await response.json();
    await use(createdOwner);
    if (createdOwner.id) await apiClient.deleteOwner(createdOwner.id);
  },

  // NOU: Creăm o mașină folosind ID-ul apiOwner-ului creat mai sus
  apiCar: async ({ apiClient, apiOwner }, use) => {
    const payload = buildApiCarData(apiOwner.id);
    const response = await apiClient.createCar(payload);
    expect(response.status()).toBe(201);
    const createdCar = await response.json();
    
    await use(createdCar);
    
    // Cleanup pentru mașină
    if (createdCar.id) await apiClient.deleteCar(createdCar.id);
  },
});

export { expect };