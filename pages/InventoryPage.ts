import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly productList: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;
  readonly pageTitle: Locator;
  readonly hamburgerMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productList = page.locator('.inventory_item');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.pageTitle = page.locator('.title');
    this.hamburgerMenu = page.locator('#react-burger-menu-btn');
  }

  async assertPageLoaded() {
    await expect(this.pageTitle).toHaveText('Products');
    await expect(this.productList.first()).toBeVisible();
  }

  async addProductToCart(productName: string) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await product.locator('button').click();
  }

  async getCartCount(): Promise<number> {
    const isVisible = await this.cartBadge.isVisible();
    if (!isVisible) return 0;
    return parseInt(await this.cartBadge.textContent() ?? '0', 10);
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async assertViewportCompatible() {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.cartIcon).toBeVisible();
    await expect(this.hamburgerMenu).toBeVisible();
  }
}
