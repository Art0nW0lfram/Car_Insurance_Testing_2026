import { test, expect } from '@playwright/test';

test('TC4: Add car flow and validation', async ({ page }) => {
  // --- PREPARATION ---
  await page.goto('/cars');
  const firstCarRow = page.locator('tbody tr').first();
  await expect(firstCarRow).toBeVisible();
  
  const existingVin = await firstCarRow.locator('td').nth(0).innerText();

  // --- STEP 1: Open the app and click on cars tab ---
  await page.goto('/');
  await page.getByRole('link', { name: 'Cars' }).click();
  await expect(page.getByRole('heading', { name: 'Cars' })).toBeVisible();

  // --- STEP 2: Verify add car button ---
  const globalAddCarBtn = page.getByRole('button', { name: 'Add Car' });
  await expect(globalAddCarBtn).toBeHidden();

  // --- STEP 3: Navigate to Owner's cars ---
  await page.getByRole('link', { name: 'Owners' }).click();
  await page.locator('tbody tr').first().getByRole('button', { name: 'View cars' }).click();
  
  // Assert the dynamic heading
  await expect(page.getByRole('heading', { name: /'s Cars/i })).toBeVisible();

  // --- STEP 4: Open Add Car form ---
  await page.getByRole('button', { name: 'Add Car' }).click();
  await expect(page.getByRole('heading', { name: 'Add Car' })).toBeVisible();

  // --- STEP 5: Fill form with bad data (Duplicate VIN) ---
  await page.getByLabel('VIN').fill(existingVin); 
  await page.getByLabel('Make').fill('Toyota');
  await page.getByLabel('Model').fill('Corolla');
  await page.getByLabel('Year of Manufacture').fill('2020');
  await page.getByLabel('Power').fill('150');
  await page.getByLabel('CC').fill('1998');
  await page.getByLabel('Emission category').selectOption('EURO6');

  // Submit the form
  await page.getByRole('button', { name: 'Create' }).click();

  // Handle error modal
  await expect(page.getByRole('heading', { name: /could not create car/i })).toBeVisible();
  await page.getByRole('button', { name: 'OK' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  
  // Re-open form
  await page.getByRole('button', { name: 'Add Car' }).click();

  // --- STEP 6: Complete with correct data ---
  const uniqueVin = `V${Math.random().toString(36).substring(2, 10).toUpperCase()}${Date.now().toString().slice(-4)}`;
  
  await page.getByLabel('VIN').fill(uniqueVin); 
  await page.getByLabel('Make').fill('Honda');
  await page.getByLabel('Model').fill('Civic');
  await page.getByLabel('Year of Manufacture').fill('2021');
  await page.getByLabel('Power').fill('200');
  await page.getByLabel('CC').fill('2000');
  await page.getByLabel('Emission category').selectOption('EURO5');
  
  // Wait for API response
  const responsePromise = page.waitForResponse(response => 
    response.url().includes('/cars') && response.request().method() === 'POST'
  );
  
  await page.getByRole('button', { name: 'Create' }).click();
  const response = await responsePromise;
  
  expect(response.ok(), `API rejected the car creation: ${response.status()}`).toBeTruthy();
  await expect(page.getByRole('heading', { name: /'s Cars/i })).toBeVisible();
});