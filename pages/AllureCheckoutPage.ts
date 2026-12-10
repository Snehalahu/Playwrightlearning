import type { Page, Locator } from '@playwright/test';
import { allureReportsPage } from '../utils/urls';

export class AllureCheckoutPage {

    private readonly couponInput: Locator;
    private readonly applyCouponButton: Locator;
    private readonly placeOrderButton: Locator;
    private readonly receipt: Locator;

    readonly receiptTotal: Locator;

    constructor(private readonly page: Page) {

        this.couponInput = page.getByLabel('Coupon');

        this.applyCouponButton = page.getByTestId('apply-coupon');

        this.placeOrderButton = page.getByTestId('place-order');

        this.receipt = page.getByTestId('receipt');

        this.receiptTotal = page.getByTestId('receipt-total');
    }

    async navigate() {
        await this.page.goto(allureReportsPage());
    }

    async selectPlan(plan: string) {
        await this.page.getByTestId(`plan-${plan}`).click();
    }

    async applyCoupon(code: string) {
        await this.couponInput.fill(code);
        await this.applyCouponButton.click();
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }

    async captureReceipt() {
        return await this.receipt.screenshot();
    }
}