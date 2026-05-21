import { test, expect } from '../fixtures';

/**
 * Responsive / viewport-specific tests.
 * These validate that the UI is usable across different screen sizes.
 */
test.describe('Responsive Design', () => {
  test('login page is usable on current viewport', async ({ loginPage, page }) => {
    await loginPage.navigate();

    const viewport = page.viewportSize();
    console.log(`Running on viewport: ${viewport?.width}x${viewport?.height}`);

    // Form elements should be visible and interactable regardless of viewport
    await loginPage.assertFormElementsVisible();
    await expect(loginPage.loginButton).toBeEnabled();
  });

  test('login button is clickable on current viewport', async ({ loginPage, page }) => {
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.assertLoginSuccess();
  });

  test('inventory page is usable on current viewport', async ({ authenticatedPage, page }) => {
    const viewport = page.viewportSize();
    console.log(`Viewport: ${viewport?.width}x${viewport?.height}`);
    await authenticatedPage.assertViewportCompatible();
  });

  test('cart icon is visible and clickable on mobile', async ({ authenticatedPage, page }) => {
    await expect(authenticatedPage.cartIcon).toBeVisible();
    await expect(authenticatedPage.cartIcon).toBeEnabled();
  });

  test('hamburger menu is accessible on all viewports', async ({ authenticatedPage }) => {
    await expect(authenticatedPage.hamburgerMenu).toBeVisible();
    await authenticatedPage.hamburgerMenu.click();
    await expect(authenticatedPage.page.locator('.bm-menu-wrap')).toBeVisible();
  });

  test('products are visible and scrollable', async ({ authenticatedPage, page }) => {
    const productCount = await authenticatedPage.productList.count();
    expect(productCount).toBeGreaterThan(0);

    // Scroll to bottom of page — works on both desktop and mobile
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(authenticatedPage.productList.last()).toBeVisible();
  });
});

test.describe('Touch Interactions', () => {
  test('tap on product add-to-cart button works', async ({ authenticatedPage }) => {
    // Playwright handles tap/click transparently per device
    await authenticatedPage.addProductToCart('Sauce Labs Backpack');
    const count = await authenticatedPage.getCartCount();
    expect(count).toBe(1);
  });
});
