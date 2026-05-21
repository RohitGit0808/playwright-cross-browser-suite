import { test, expect } from '../fixtures';

/**
 * These tests run across ALL configured browsers and devices.
 * Each test.describe block runs once per project in playwright.config.ts.
 */
test.describe('Cross-Browser: Login', () => {
  test('login page loads correctly on all browsers', async ({ loginPage, page }) => {
    await loginPage.navigate();
    await loginPage.assertFormElementsVisible();
    await expect(page).toHaveTitle(/Swag Labs/);
  });

  test('login works correctly on all browsers', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.assertLoginSuccess();
  });

  test('error message displays correctly on all browsers', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('invalid', 'invalid');
    await expect(loginPage.errorMessage).toBeVisible();
  });
});

test.describe('Cross-Browser: Inventory', () => {
  test('products page loads on all browsers', async ({ authenticatedPage }) => {
    await authenticatedPage.assertPageLoaded();
  });

  test('cart interaction works on all browsers', async ({ authenticatedPage }) => {
    await authenticatedPage.addProductToCart('Sauce Labs Backpack');
    const count = await authenticatedPage.getCartCount();
    expect(count).toBe(1);
  });

  test('navigation to cart works on all browsers', async ({ authenticatedPage, page }) => {
    await authenticatedPage.addProductToCart('Sauce Labs Backpack');
    await authenticatedPage.goToCart();
    await expect(page).toHaveURL(/cart/);
  });
});
