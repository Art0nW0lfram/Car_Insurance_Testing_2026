import { expect, type APIRequestContext, type APIResponse } from '@playwright/test';

export type OwnerCreatePayload = {
  name: string;
  birthdate: string;
  year_of_driver_license: number;
  driver_license_cat?: 'A' | 'B' | 'C' | 'D' | 'E' | 'NONE' | null;
  email?: string | null;
};

export type CarCreatePayload = {
  vin: string;
  make?: string | null;
  model?: string | null;
  year_of_manufacture: number;
  category?: 'EURO3' | 'EURO4' | 'EURO5' | 'EURO6' | 'HYBRID' | 'ELECTRIC' | null;
  cc: number;
  power: number;
  owner_id: string;
};

export type PolicyCreatePayload = {
  provider?: string | null;
  startDate: string;
  endDate: string;
  paid_amount: number | string;
};

export type ClaimCreatePayload = {
  claim_date: string;
  description: string;
  amount: number | string;
};

export class InsuranceApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async getHealth() {
    return this.request.get('/health');
  }

  async getLicenses() {
    return this.request.get('/api/licenses');
  }

  async getOwners() {
    return this.request.get('/api/owners');
  }

  async createOwner(payload: OwnerCreatePayload) {
    return this.request.post('/api/owners', { data: payload });
  }

  async getOwner(ownerId: string) {
    return this.request.get(`/api/owners/${ownerId}`);
  }

  async updateOwner(ownerId: string, payload: Partial<Pick<OwnerCreatePayload, 'driver_license_cat' | 'email'>>) {
    return this.request.patch(`/api/owners/${ownerId}`, { data: payload });
  }

  async deleteOwner(ownerId: string) {
    return this.request.delete(`/api/owners/${ownerId}`);
  }

  async getCars() {
    return this.request.get('/api/cars');
  }

  async getCarCategories() {
    return this.request.get('/api/cars/cars-categories');
  }

  async createCar(payload: CarCreatePayload) {
    return this.request.post('/api/cars', { data: payload });
  }

  async getCar(carId: string) {
    return this.request.get(`/api/cars/${carId}`);
  }

  async deleteCar(carId: string) {
    return this.request.delete(`/api/cars/${carId}`);
  }

  async getInsuranceValidity(carId: string, date?: string) {
    return this.request.get(`/api/cars/${carId}/insurance-valid`, {
      params: date ? { date } : undefined,
    });
  }

  async createPolicy(carId: string, payload: PolicyCreatePayload) {
    return this.request.post(`/api/cars/${carId}/policies`, { data: payload });
  }

  async createClaim(carId: string, payload: ClaimCreatePayload) {
    return this.request.post(`/api/cars/${carId}/claims`, { data: payload });
  }

  async getCarHistory(carId: string) {
    return this.request.get(`/api/cars/${carId}/history`);
  }
}

export async function expectJson<T>(response: APIResponse, expectedStatus?: number): Promise<T> {
  if (expectedStatus !== undefined) {
    expect(response.status()).toBe(expectedStatus);
  }

  return (await response.json()) as T;
}

