import { test, expect } from '../fixture/fixtures';

test.describe('Checkout', () => {

  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ parallelRunsPage }) => {
    await parallelRunsPage.navigate();
  });

  test('cart is ready', async ({ parallelRunsPage }) => {
    await expect(parallelRunsPage.cartStatus)
      .toHaveText('Ready');
  });

  test('payment goes through', async ({ parallelRunsPage }) => {
    await parallelRunsPage.makePayment();

    await expect(parallelRunsPage.paymentStatus)
      .toHaveText('Paid');
  });

  test('order is confirmed', async ({ parallelRunsPage }) => {
    await expect(parallelRunsPage.orderConfirmation)
      .toHaveText('Confirmed');
  });
});