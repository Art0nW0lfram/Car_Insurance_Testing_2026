import { test, expect } from '../../fixtures';
import { KNOWN_CAR_IDS, KNOWN_OWNER_IDS } from '../../../shared/data';

test('[NAV-001] navigation is visible on every main page', async ({
  ownersPage,
  carsPage,
  aboutPage,
  addOwnerPage,
  ownerCarsPage,
  addCarPage,
  viewCarPage,
}) => {
  const pages = [
    () => ownersPage.goto(),
    () => carsPage.goto(),
    () => aboutPage.goto(),
    () => addOwnerPage.goto(),
    () => ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars"),
    () => addCarPage.goto(KNOWN_OWNER_IDS.alex),
    () => viewCarPage.goto(KNOWN_CAR_IDS.electricRenault),
  ];

  for (const openPage of pages) {
    await openPage();
    await ownersPage.nav.expectVisible();
  }
});

test('[NAV-002] owners link opens the owners list page', async ({ page, aboutPage, ownersPage }) => {
  await aboutPage.goto();

  await aboutPage.nav.goToOwners();

  await expect(page).toHaveURL('/');
  await ownersPage.heading.expectVisible();
});

test('[NAV-003] cars link opens the cars list page', async ({ page, ownersPage, carsPage }) => {
  await ownersPage.goto();

  await ownersPage.nav.goToCars();

  await expect(page).toHaveURL('/cars');
  await carsPage.heading.expectVisible();
});

test('[NAV-004] about link opens the about page', async ({ page, ownersPage, aboutPage }) => {
  await ownersPage.goto();

  await ownersPage.nav.goToAbout();

  await expect(page).toHaveURL('/about');
  await aboutPage.heading.expectVisible();
});

test('[NAV-005] the app title stays the same across pages', async ({
  page,
  ownersPage,
  carsPage,
  aboutPage,
  addOwnerPage,
  ownerCarsPage,
  addCarPage,
  viewCarPage,
}) => {
  const pages = [
    () => ownersPage.goto(),
    () => carsPage.goto(),
    () => aboutPage.goto(),
    () => addOwnerPage.goto(),
    () => ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars"),
    () => addCarPage.goto(KNOWN_OWNER_IDS.alex),
    () => viewCarPage.goto(KNOWN_CAR_IDS.electricRenault),
  ];

  for (const openPage of pages) {
    await openPage();
    await expect(page).toHaveTitle('car-insurance-demo');
  }
});

test('[NAV-006] dark mode toggle is visible on all major pages', async ({
  ownersPage,
  carsPage,
  aboutPage,
  addOwnerPage,
  ownerCarsPage,
  addCarPage,
  viewCarPage,
}) => {
  const pages = [
    () => ownersPage.goto(),
    () => carsPage.goto(),
    () => aboutPage.goto(),
    () => addOwnerPage.goto(),
    () => ownerCarsPage.goto(KNOWN_OWNER_IDS.alex, "Alex Rider's Cars"),
    () => addCarPage.goto(KNOWN_OWNER_IDS.alex),
    () => viewCarPage.goto(KNOWN_CAR_IDS.electricRenault),
  ];

  for (const openPage of pages) {
    await openPage();
    await ownersPage.nav.themeToggle.expectVisible();
  }
});

test('[NAV-007] dark mode toggle changes the theme', async ({ ownersPage }) => {
  await ownersPage.goto();

  const before = await ownersPage.bodyBackgroundColor();
  await ownersPage.nav.toggleTheme();
  const after = await ownersPage.bodyBackgroundColor();

  expect(after).not.toBe(before);
  await ownersPage.heading.expectVisible();
});

test('[NAV-008] navigation still works after toggling dark mode', async ({ page, ownersPage, carsPage, aboutPage }) => {
  await ownersPage.goto();
  await ownersPage.nav.toggleTheme();

  await ownersPage.nav.goToCars();
  await expect(page).toHaveURL('/cars');
  await carsPage.heading.expectVisible();

  await carsPage.nav.goToAbout();
  await expect(page).toHaveURL('/about');
  await aboutPage.heading.expectVisible();

  await aboutPage.nav.goToOwners();
  await expect(page).toHaveURL('/');
  await ownersPage.heading.expectVisible();
});
