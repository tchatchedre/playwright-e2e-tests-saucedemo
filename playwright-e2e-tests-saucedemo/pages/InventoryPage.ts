import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async expectInventoryPage() {
    await expect(this.page).toHaveURL(/inventory/);
    await expect(this.page.locator('.inventory_item')).toHaveCount(6);
  }

  async addBackpackToCart() {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  }

  async goToCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

  async expectCartBadge(count: string) {
    await expect(this.page.locator('.shopping_cart_badge')).toHaveText(count);
  }
}
