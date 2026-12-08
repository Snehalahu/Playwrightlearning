
import type { Page, Locator } from '@playwright/test';

export class CartPage {
  private readonly placeOrderButton: Locator;

  readonly confirmation: Locator;

  constructor(private readonly page: Page) {
    this.placeOrderButton = page.getByRole('button', {
      name: 'Place order',
      exact: true,
    });

    this.confirmation = page.getByRole('heading', {
      name: 'Order placed',
      exact: true,
    });
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }
}
