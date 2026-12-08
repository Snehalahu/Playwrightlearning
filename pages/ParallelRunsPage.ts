
import type { Page, Locator } from '@playwright/test';
import { practicePage } from '../utils/urls';

export class ParallelRunsPage {

  // Checkout locators
  readonly cartStatus: Locator;
  readonly paymentStatus: Locator;
  readonly orderConfirmation: Locator;
  private readonly payButton: Locator;

  // Order locators
  private readonly orderId: Locator;
  private readonly createOrderButton: Locator;
  readonly orderResult: Locator;

  constructor(private readonly page: Page) {

    // Checkout
    this.cartStatus = page.getByTestId('checkout-cart');
    this.paymentStatus = page.getByTestId('checkout-payment');
    this.orderConfirmation = page.getByTestId('checkout-confirm');
    this.payButton = page.getByTestId('checkout-pay');

    // Orders
    this.orderId = page.getByTestId('order-id');
    this.createOrderButton = page.getByTestId('order-create');
    this.orderResult = page.getByTestId('order-result');
  }

  async navigate() {
    await this.page.goto(practicePage());
  }

  async makePayment() {
    await this.payButton.click();
  }

  async createOrder(id: string) {
    await this.orderId.fill(id);
    await this.createOrderButton.click();
  }
  async generateReport(name: string) {
    await this.page
      .getByTestId(`report-${name}-generate`)
      .click();
}

reportStatus(name: string): Locator {
  return this.page.getByTestId(`report-${name}-status`);
}
}
