import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async expectBackpackInCart() {
    await expect(this.page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}
