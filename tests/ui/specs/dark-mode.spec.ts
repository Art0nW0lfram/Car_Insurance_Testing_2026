import { test, expect } from '../fixtures/ui.fixtures';

test.describe('TC3: Dark Mode', () => {

  test('toggle dark mode on and off @theme', async ({ page }) => {
    await page.goto('/');
    
    const themeToggle = page.getByRole('button', { name: /dark|light|theme/i });
    await expect(themeToggle).toBeVisible();

    await themeToggle.click();
    await expect(page.locator('html')).toHaveAttribute('class', /dark/);

    await themeToggle.click();
    await expect(page.locator('html')).not.toHaveAttribute('class', /dark/);
  });

  test('keep theme when changing between tabs @theme @bug', async ({ page }) => {
    await page.goto('/');
    
    const themeToggle = page.getByRole('button', { name: /dark|light|theme/i });
    await themeToggle.click();
    await expect(page.locator('html')).toHaveAttribute('class', /dark/);

    await page.getByRole('link', { name: 'Owners' }).click();
    await expect(page.locator('html')).toHaveAttribute('class', /dark/);

    await page.getByRole('link', { name: 'Cars' }).click();
    await expect(page.locator('html')).toHaveAttribute('class', /dark/);

    await page.getByRole('link', { name: 'About' }).click();
    await expect(page.locator('html')).toHaveAttribute('class', /dark/);
  });
  
});