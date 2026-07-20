import { expectJson } from '../client/insurance-api.client';
import { test, expect } from '../fixtures/insurance-api.fixtures';

const KNOWN_OWNER_ID = '12121212-1212-1212-1212-121212121212';
const KNOWN_CAR_ID = '57575757-5757-5757-5757-575757575757';

test.describe('Insurance API', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'API tests run once in the chromium project.');

  test('GET /health returns ok status', async ({ api }) => {
    const response = await api.getHealth();
    const body = await expectJson<{ status: string }>(response, 200);

    expect(body.status).toBe('ok');
  });

  test('GET /api/licenses returns the available driver categories', async ({ api }) => {
    const response = await api.getLicenses();
    const body = await expectJson<string[]>(response, 200);

    expect(body).toEqual(['A', 'B', 'C', 'D', 'E', 'NONE']);
  });

  test('GET /api/owners returns a paginated owner list', async ({ api }) => {
    const response = await api.getOwners();
    const body = await expectJson<{
      count: number;
      items: Array<{ id: string; name: string; email: string | null }>;
      next_page: string | null;
      previous_page: string | null;
    }>(response, 200);

    expect(body.count).toBeGreaterThan(0);
    expect(body.items.length).toBeGreaterThan(0);
    expect(body.items[0]).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
      }),
    );
  });

  test('POST /api/owners creates an owner and PATCH /api/owners/{owner_id} updates it', async ({
    api,
    createTempOwner,
  }) => {
    const createdOwner = await createTempOwner();

    const ownerResponse = await api.getOwner(createdOwner.id);
    const owner = await expectJson<{ id: string; name: string; email: string | null }>(ownerResponse, 200);
    expect(owner).toEqual(
      expect.objectContaining({
        id: createdOwner.id,
        name: 'Api Owner',
        email: createdOwner.email,
      }),
    );

    const updatedEmail = `updated.${createdOwner.email}`;
    const patchResponse = await api.updateOwner(createdOwner.id, { email: updatedEmail });
    const patchedOwner = await expectJson<{ id: string; name: string; email: string | null }>(patchResponse, 200);

    expect(patchedOwner).toEqual(
      expect.objectContaining({
        id: createdOwner.id,
        name: 'Api Owner',
        email: updatedEmail,
      }),
    );
  });

  test('POST /api/owners rejects an invalid owner name', async ({ api }) => {
    const response = await api.createOwner({
      name: `Api Owner ${Date.now()}`,
      birthdate: '1992-06-29',
      year_of_driver_license: 2012,
      driver_license_cat: 'B',
      email: `invalid.owner.${Date.now()}@example.com`,
    });
    const body = await expectJson<{ error_code: string; detail: string }>(response, 422);

    expect(body.error_code).toBe('owner_validation_error');
    expect(body.detail).toContain('Owner name must contain only letters and single spaces');
  });

  test('GET /api/owners/{owner_id} returns a known owner', async ({ api }) => {
    const response = await api.getOwner(KNOWN_OWNER_ID);
    const body = await expectJson<{ id: string; name: string; email: string | null }>(response, 200);

    expect(body).toEqual({
      id: KNOWN_OWNER_ID,
      name: 'Alex Rider',
      email: 'alex@example.com',
    });
  });

  test('GET /api/cars returns a paginated car list', async ({ api }) => {
    const response = await api.getCars();
    const body = await expectJson<{
      count: number;
      items: Array<{
        id: string;
        vin: string;
        owner: { id: string; name: string; email: string | null };
      }>;
    }>(response, 200);

    expect(body.count).toBeGreaterThan(0);
    expect(body.items.length).toBeGreaterThan(0);
    expect(body.items[0]).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        vin: expect.any(String),
        owner: expect.objectContaining({
          id: expect.any(String),
          name: expect.any(String),
        }),
      }),
    );
  });

  test('GET /api/cars/cars-categories returns the available car categories', async ({ api }) => {
    const response = await api.getCarCategories();
    const body = await expectJson<string[]>(response, 200);

    expect(body).toEqual(['EURO3', 'EURO4', 'EURO5', 'EURO6', 'HYBRID', 'ELECTRIC']);
  });

  test('GET /api/cars/{car_id} returns a known car', async ({ api }) => {
    const response = await api.getCar(KNOWN_CAR_ID);
    const body = await expectJson<{
      id: string;
      vin: string;
      owner: { id: string; name: string; email: string | null };
    }>(response, 200);

    expect(body).toEqual(
      expect.objectContaining({
        id: KNOWN_CAR_ID,
        vin: 'VINNONE00001',
        owner: expect.objectContaining({
          name: 'No License Owner',
        }),
      }),
    );
  });

  test('POST /api/cars creates a car for a temporary owner', async ({ api, createTempOwner, createTempCar }) => {
    const owner = await createTempOwner();
    const car = await createTempCar(owner.id);

    const response = await api.getCar(car.id);
    const body = await expectJson<{
      id: string;
      vin: string;
      owner: { id: string; name: string; email: string | null };
    }>(response, 200);

    expect(body).toEqual(
      expect.objectContaining({
        id: car.id,
        vin: car.vin,
        owner: expect.objectContaining({
          id: owner.id,
        }),
      }),
    );
  });

  test('POST /api/cars rejects an invalid VIN length', async ({ api, createTempOwner }) => {
    const owner = await createTempOwner();
    const response = await api.createCar({
      vin: 'JTDBR32E720012345',
      make: 'Toyota',
      model: 'Corolla',
      year_of_manufacture: 2024,
      category: 'EURO6',
      cc: 1800,
      power: 120,
      owner_id: owner.id,
    });
    const body = await expectJson<{ error_code: string; detail: string }>(response, 400);

    expect(body.error_code).toBe('invalid_vin');
    expect(body.detail).toContain('VIN must contain only letters and numbers');
  });

  test('GET /api/cars/{car_id}/insurance-valid requires a date query parameter', async ({ api }) => {
    const response = await api.getInsuranceValidity(KNOWN_CAR_ID);
    const body = await expectJson<{ error_code: string; detail: string }>(response, 422);

    expect(body.error_code).toBe('request_validation_error');
    expect(body.detail).toBe('The date field is required');
  });

  test('policy creation makes insurance validity true for the covered date', async ({
    api,
    createTempOwner,
    createTempCar,
  }) => {
    const owner = await createTempOwner();
    const car = await createTempCar(owner.id);

    const createPolicyResponse = await api.createPolicy(car.id, {
      provider: 'BDD Insurance',
      startDate: '2026-01-01',
      endDate: '2026-12-31',
      paid_amount: 500,
    });
    const policy = await expectJson<{
      id: string;
      car_id: string;
      provider: string | null;
      status: string;
      paid_amount: string;
    }>(createPolicyResponse, 201);

    expect(policy).toEqual(
      expect.objectContaining({
        car_id: car.id,
        provider: 'BDD Insurance',
        status: 'ACTIVE',
        paid_amount: '500.00',
      }),
    );

    const insuranceResponse = await api.getInsuranceValidity(car.id, '2026-07-15');
    const insurance = await expectJson<{ car_id: string; date: string; valid: boolean }>(insuranceResponse, 200);

    expect(insurance).toEqual({
      car_id: car.id,
      date: '2026-07-15',
      valid: true,
    });

    const historyResponse = await api.getCarHistory(car.id);
    const history = await expectJson<Array<{ type: string; policy_id?: string }>>(historyResponse, 200);

    expect(history.some((item) => item.type === 'POLICY')).toBe(true);
  });

  test('claim creation adds a CLAIM entry to car history', async ({ api, createTempOwner, createTempCar }) => {
    const owner = await createTempOwner();
    const car = await createTempCar(owner.id, { vin: 'JTDBR32E72009999' });

    const createClaimResponse = await api.createClaim(car.id, {
      claim_date: '2026-07-15',
      description: 'Api claim 1',
      amount: 123,
    });
    const claim = await expectJson<{
      id: string;
      car_id: string;
      claim_date: string;
      description: string;
      amount: string;
    }>(createClaimResponse, 201);

    expect(claim).toEqual(
      expect.objectContaining({
        car_id: car.id,
        claim_date: '2026-07-15',
        description: 'Api claim 1',
        amount: '123.00',
      }),
    );

    const historyResponse = await api.getCarHistory(car.id);
    const history = await expectJson<Array<{ type: string; description?: string }>>(historyResponse, 200);

    expect(history.some((item) => item.type === 'CLAIM' && item.description === 'Api claim 1')).toBe(true);
  });
});
