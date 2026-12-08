
import { test, expect } from '@playwright/test';
import { ParallelRunsPage } from '../pages/ParallelRunsPage';

test.describe('Checkout', () => {

  test.describe.configure({ mode: 'serial' });

  let checkout: ParallelRunsPage;

  test.beforeEach(async ({ page }) => {
    checkout = new ParallelRunsPage(page);
    await checkout.navigate();
  });

  test('cart is ready', async () => {
    await expect(checkout.cartStatus).toHaveText('Ready');
  });

  test('payment goes through', async () => {
    await checkout.makePayment();

    await expect(checkout.paymentStatus).toHaveText('Paid');
  });

  test('order is confirmed', async () => {
    await expect(checkout.orderConfirmation)
      .toHaveText('Confirmed');
  });
});
