import { test, expect } from '../../fixtures';
import { uniqueOwnerData } from '../../../shared/data';

test('[OWN-ADD-001] add owner page loads successfully', async ({ addOwnerPage }) => {
  await addOwnerPage.goto();

  await addOwnerPage.nameInput.expectVisible();
  await addOwnerPage.birthdateInput.expectVisible();
  await addOwnerPage.licenseYearInput.expectVisible();
  await addOwnerPage.categorySelect.expectVisible();
  await addOwnerPage.emailInput.expectVisible();
  await addOwnerPage.createButton.expectVisible();
  await addOwnerPage.cancelButton.expectVisible();
});

test('[OWN-ADD-002] create owner with valid data', async ({ page, addOwnerPage }) => {
  const owner = uniqueOwnerData();
  await addOwnerPage.goto();

  await addOwnerPage.fillForm({
    name: owner.name,
    birthdate: owner.birthdate,
    licenseYear: owner.licenseYear,
    category: 'B',
    email: owner.email,
  });
  await addOwnerPage.submit();

  await expect(page).toHaveURL('/');
  await expect(page.getByText(owner.email)).toBeVisible();
});

test('[OWN-ADD-003] cancel returns to the owners page without saving', async ({ page, addOwnerPage }) => {
  const owner = uniqueOwnerData();
  await addOwnerPage.goto();

  await addOwnerPage.fillForm({
    name: owner.name,
    birthdate: owner.birthdate,
    licenseYear: owner.licenseYear,
    category: 'A',
    email: owner.email,
  });
  await addOwnerPage.cancel();

  await expect(page).toHaveURL('/');
  await expect(page.getByText(owner.email)).toHaveCount(0);
});

test('[OWN-ADD-004] name is required', async ({ page, addOwnerPage }) => {
  await addOwnerPage.goto();

  await addOwnerPage.fillForm({
    birthdate: '1992-06-29',
    licenseYear: '2012',
    category: 'B',
    email: 'missing.name@example.com',
  });
  await addOwnerPage.submit();

  await expect(page).toHaveURL('/owners/add');
  await addOwnerPage.nameInput.expectInvalid();
});

test('[OWN-ADD-005] birthdate is required', async ({ page, addOwnerPage }) => {
  await addOwnerPage.goto();

  await addOwnerPage.fillForm({
    name: 'Docs Missing Birthdate',
    licenseYear: '2012',
    category: 'B',
    email: 'missing.birthdate@example.com',
  });
  await addOwnerPage.submit();

  await expect(page).toHaveURL('/owners/add');
  await addOwnerPage.birthdateInput.expectInvalid();
});

test('[OWN-ADD-006] license year is required', async ({ page, addOwnerPage }) => {
  await addOwnerPage.goto();

  await addOwnerPage.fillForm({
    name: 'Docs Missing License Year',
    birthdate: '1992-06-29',
    category: 'B',
    email: 'missing.license.year@example.com',
  });
  await addOwnerPage.submit();

  await expect(page).toHaveURL('/owners/add');
  await addOwnerPage.licenseYearInput.expectInvalid();
});

test('[OWN-ADD-007] valid license category can be selected', async ({ addOwnerPage }) => {
  await addOwnerPage.goto();

  for (const category of ['A', 'B', 'C', 'D', 'E', 'NONE']) {
    await addOwnerPage.selectCategory(category);
    await addOwnerPage.categorySelect.expectValue(category);
  }
});

test('[OWN-ADD-008] license year before birthdate shows validation error', async ({ addOwnerPage }) => {
  await addOwnerPage.goto();

  await addOwnerPage.fillForm({
    name: 'Docs Invalid License Year',
    birthdate: '1992-06-29',
    licenseYear: '1990',
    category: 'B',
    email: 'invalid.license.year@example.com',
  });
  await addOwnerPage.submit();

  await addOwnerPage.licenseYearError.expectVisible();
  await addOwnerPage.licenseYearError.expectText('License year must be after birthdate.');
});

test('[OWN-ADD-009] owner can be created with a unique email value', async ({ page, addOwnerPage }) => {
  const owner = uniqueOwnerData();
  await addOwnerPage.goto();

  await addOwnerPage.fillForm({
    name: owner.name,
    birthdate: owner.birthdate,
    licenseYear: owner.licenseYear,
    category: 'C',
    email: owner.email,
  });
  await addOwnerPage.submit();

  await expect(page).toHaveURL('/');
  await expect(page.getByText(owner.email)).toBeVisible();
});

test('[OWN-ADD-010] email format validation is shown for invalid email', async ({ page, addOwnerPage }) => {
  await addOwnerPage.goto();

  await addOwnerPage.fillForm({
    name: 'Docs Invalid Email',
    birthdate: '1992-06-29',
    licenseYear: '2012',
    category: 'D',
    email: 'not-an-email',
  });
  await addOwnerPage.submit();

  await expect(page).toHaveURL('/owners/add');
  await addOwnerPage.emailInput.expectInvalid();
});

test('[OWN-ADD-011] email can be optional if left empty', async ({ page, addOwnerPage }) => {
  const owner = uniqueOwnerData();
  await addOwnerPage.goto();

  await addOwnerPage.fillForm({
    name: owner.name,
    birthdate: owner.birthdate,
    licenseYear: owner.licenseYear,
    category: 'E',
  });
  await addOwnerPage.submit();

  await expect(page).toHaveURL('/');
  await expect(page.getByText(owner.name)).toBeVisible();
});

test('[OWN-ADD-012] form accepts the NONE license category', async ({ page, addOwnerPage }) => {
  const owner = uniqueOwnerData();
  await addOwnerPage.goto();

  await addOwnerPage.fillForm({
    name: owner.name,
    birthdate: owner.birthdate,
    licenseYear: owner.licenseYear,
    category: 'NONE',
    email: owner.email,
  });
  await addOwnerPage.submit();

  await expect(page).toHaveURL('/');
  await expect(page.getByText(owner.email)).toBeVisible();
});
