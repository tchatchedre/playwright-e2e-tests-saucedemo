import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async fillCustomerInformation() {
    await this.page.locator('[data-test="firstName"]').fill('Naloria');
    await this.page.locator('[data-test="lastName"]').fill('QA');
    await this.page.locator('[data-test="postalCode"]').fill('95000');
    await this.page.locator('[data-test="continue"]').click();
  }

  async finishOrder() {
    await this.page.locator('[data-test="finish"]').click();
  }

  async expectOrderConfirmation() {
    await expect(this.page.locator('.complete-header')).toHaveText('Thank you for your order!');
  }
}
