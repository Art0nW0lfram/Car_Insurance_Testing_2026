import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { buildApiOwnerData, buildApiCarData } from '../../shared/data/test-data';

// --- GIVEN ---
Given('a temporary owner and car exist in the system', async function (this: CustomWorld) {
  const ownerRes = await this.apiClient.createOwner(buildApiOwnerData());
  expect(ownerRes.status()).toBe(201);
  const owner = await ownerRes.json();
  this.tempOwnerId = owner.id; 

  const carRes = await this.apiClient.createCar(buildApiCarData(owner.id));
  expect(carRes.status()).toBe(201);
  const car = await carRes.json();
  this.tempCarId = car.id; 
});

// --- WHEN ---
When('I create an insurance policy for the car via API', async function (this: CustomWorld) {
  const policyPayload = {
    provider: 'Endava Insurance',
    startDate: '2026-01-01', // Anul curent
    endDate: '2026-12-31',
    paid_amount: 1500
  };
  const response = await this.apiClient.createPolicy(this.tempCarId!, policyPayload);
  expect(response.status()).toBe(201);
});

When('I create a claim for the car via API', async function (this: CustomWorld) {
  const claimPayload = {
    claim_date: '2026-07-01', // O dată din trecutul recent/prezent (Valid!)
    description: 'Bara fata lovita',
    amount: 500
  };
  const response = await this.apiClient.createClaim(this.tempCarId!, claimPayload);
  
  // Plasă de siguranță ca să vedem instant dacă nu-i convine ceva la text
  if (response.status() !== 201) {
      console.error('🚨 MOTIVUL ERORII API PENTRU DAUNĂ:', await response.json());
  }
  expect(response.status()).toBe(201);
});

When('I view the car history in the UI', async function (this: CustomWorld) {
  await this.viewCarPage.goto(this.tempCarId!); 
  await this.viewCarPage.openHistory(); 
});

// --- THEN (API) ---
Then('the car insurance should be valid during the policy period', async function (this: CustomWorld) {
  const response = await this.apiClient.getInsuranceValidity(this.tempCarId!, '2026-06-01'); // În interiorul poliței
  const data = await response.json();
  expect(data.valid).toBe(true); 
});

Then('the car insurance should be invalid outside the policy period', async function (this: CustomWorld) {
  const response = await this.apiClient.getInsuranceValidity(this.tempCarId!, '2027-02-01'); // Anul viitor (expirată)
  const data = await response.json();
  expect(data.valid).toBe(false); 
});

// --- THEN (UI) ---
Then('the history should contain the policy entry', async function (this: CustomWorld) {
  await this.viewCarPage.expectHistoryContains('Endava Insurance'); 
  await this.viewCarPage.expectHistoryContains('1500'); 
});

Then('the history should contain the claim entry', async function (this: CustomWorld) {
  await this.viewCarPage.expectHistoryContains('Bara fata lovita');
  await this.viewCarPage.closeHistoryWithCancel();
});