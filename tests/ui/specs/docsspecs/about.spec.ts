import { test, expect } from '../../fixtures';

test('[ABOUT-001] about page loads successfully', async ({ aboutPage }) => {
  await aboutPage.goto();

  await aboutPage.heading.expectVisible();
});

test('[ABOUT-002] introductory paragraph is displayed', async ({ aboutPage }) => {
  await aboutPage.goto();

  await aboutPage.introDescription.expectContainsText(
    'We help drivers find reliable, affordable, and comprehensive car policy coverage',
  );
});

test('[ABOUT-003] what we offer section is visible', async ({ page, aboutPage }) => {
  await aboutPage.goto();

  await expect(page.getByRole('heading', { name: 'What We Offer' })).toBeVisible();
  await aboutPage.offerList.expectVisible();
});

test('[ABOUT-004] offer list contains multiple bullet items', async ({ page, aboutPage }) => {
  await aboutPage.goto();

  await expect(page.getByTestId('about-features-list-list-item-coverage')).toContainText(
    'Comprehensive coverage',
  );
  await expect(page.getByTestId('about-features-list-list-item-plans')).toContainText('Flexible policy plans');
  await expect(page.getByTestId('about-features-list-list-item-quotes')).toContainText('Fast online quotes');
  await expect(page.getByTestId('about-features-list-list-item-support')).toContainText(
    'Dedicated customer support',
  );
  await expect(page.getByTestId('about-features-list-list-item-claims')).toContainText(
    'Quick and efficient claims processing',
  );
});

test('[ABOUT-005] why choose us section is visible', async ({ page, aboutPage }) => {
  await aboutPage.goto();

  await expect(page.getByRole('heading', { name: 'Why Choose Us?' })).toBeVisible();
  await aboutPage.whyChooseUsDescription.expectContainsText(
    'Our platform compares multiple policy options',
  );
});

test('[ABOUT-006] our commitment section is visible', async ({ page, aboutPage }) => {
  await aboutPage.goto();

  await expect(page.getByRole('heading', { name: 'Our Commitment' })).toBeVisible();
  await aboutPage.commitmentDescription.expectContainsText(
    'We are committed to protecting what matters most',
  );
});

test('[ABOUT-007] top navigation works from the About page', async ({ page, aboutPage, ownersPage, carsPage }) => {
  await aboutPage.goto();

  await aboutPage.nav.goToOwners();
  await expect(page).toHaveURL('/');
  await ownersPage.heading.expectVisible();

  await ownersPage.nav.goToAbout();
  await expect(page).toHaveURL('/about');

  await aboutPage.nav.goToCars();
  await expect(page).toHaveURL('/cars');
  await carsPage.heading.expectVisible();
});
