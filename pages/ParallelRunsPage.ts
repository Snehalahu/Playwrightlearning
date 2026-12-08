
import type { Page, Locator } from '@playwright/test';
import { practicePage } from '../utils/urls';

export class ParallelRunsPage {

  readonly cartStatus: Locator;
  readonly paymentStatus: Locator;
  readonly orderConfirmation: Locator;

  private readonly payButton: Locator;

  constructor(private readonly page: Page) {
    this.cartStatus = page.getByTestId('checkout-cart');
    this.paymentStatus = page.getByTestId('checkout-payment');
    this.orderConfirmation = page.getByTestId('checkout-confirm');

    this.payButton = page.getByTestId('checkout-pay');
  }

  async navigate() {
    await this.page.goto(practicePage());
  }

  async makePayment() {
    await this.payButton.click();
  }
}
