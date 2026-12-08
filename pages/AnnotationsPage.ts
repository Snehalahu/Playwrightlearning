
import type { Page, Locator } from '@playwright/test';
import { annotationsPage } from '../utils/urls';

export class AnnotationsPage {

  private readonly couponInput: Locator;
  private readonly couponApply: Locator;
  private readonly exportButton: Locator;
  private readonly copyLink: Locator;

  readonly orderTotal: Locator;
  readonly exportStatus: Locator;
  readonly copyStatus: Locator;

  constructor(private readonly page: Page) {
    this.couponInput = page.getByTestId('coupon-input');
    this.couponApply = page.getByTestId('coupon-apply');
    this.exportButton = page.getByTestId('export-button');
    this.copyLink = page.getByTestId('copy-link');

    this.orderTotal = page.getByTestId('order-total');
    this.exportStatus = page.getByTestId('export-status');
    this.copyStatus = page.getByTestId('copy-status');
  }

  async navigate() {
    await this.page.goto(annotationsPage());
  }

  async applyCoupon(code: string) {
    await this.couponInput.fill(code);
    await this.couponApply.click();
  }

  async exportCSV() {
    await this.exportButton.click();
  }

  async copyOrderLink() {
    await this.copyLink.click();
  }
}
