
import type { Page, Locator } from '@playwright/test';

export class ProductsPage {
  private readonly products: Locator;
  private readonly cartButton: Locator;

  constructor(private readonly page: Page) {
    this.products = page.getByRole('listitem');

    this.cartButton = page.getByRole('button', {
      name: /^Cart/,
    });
  }

  async add(productName: string) {
    await this.products
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add' })
      .click();
  }

  async openCart() {
    await this.cartButton.click();
  }
}
