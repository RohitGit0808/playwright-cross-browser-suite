import { test, expect } from '../fixtures';

/**
 * Tests that demonstrate browser-specific behavior differences.
 * Useful for catching bugs that only appear in certain browsers.
 */
test.describe('Browser Compatibility', () => {
  test('page title is consistent across browsers', async ({ page }) => {
    await page.goto('/');
    const title = await page.title();
    expect(title).toContain('Swag Labs');
  });

  test('CSS renders login form correctly across browsers', async ({ loginPage, page }) => {
    await loginPage.navigate();

    const loginBox = page.locator('.login_wrapper');
    await expect(loginBox).toBeVisible();

    // Verify the login container has rendered with proper dimensions
    const boundingBox = await loginBox.boundingBox();
    expect(boundingBox).not.toBeNull();
    expect(boundingBox!.width).toBeGreaterThan(0);
    expect(boundingBox!.height).toBeGreaterThan(0);
  });

  test('JavaScript interactions work across browsers', async ({ loginPage, page }) => {
    await loginPage.navigate();

    // Type and clear to test JS event handling
    await loginPage.usernameInput.fill('test_input');
    await expect(loginPage.usernameInput).toHaveValue('test_input');
    await loginPage.usernameInput.clear();
    await expect(loginPage.usernameInput).toHaveValue('');
  });

  test('form submission works across browsers', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.assertLoginSuccess();
  });

  test('cookies and session storage work across browsers', async ({ page }) => {
    await page.goto('/');
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL(/inventory/);

    const cookies = await page.context().cookies();
    expect(cookies.length).toBeGreaterThan(0);
  });

  test('URL navigation is consistent across browsers', async ({ page }) => {
    await page.goto('/');
    expect(page.url()).toContain('saucedemo.com');

    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');

    await expect(page).toHaveURL(/inventory\.html/);
  });
});
