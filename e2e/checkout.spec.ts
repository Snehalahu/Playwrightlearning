/*import { test, expect } from '../fixture/fixtures';
import { env } from "../utils/env";


test('checks out two products', async ({ loginPage, productsPage, cartPage }) => {
  await loginPage.open();
  await loginPage.signIn(process.env.SHOP_EMAIL!, process.env.SHOP_PASSWORD!);
  await productsPage.add('product-mug');
  await productsPage.add('product-notebook');
  await productsPage.openCart();
  await cartPage.placeOrder();
  await expect(cartPage.confirmation).toBeVisible();
});
*/
import { test, expect } from '@playwright/test';
import { practicePage } from './practice-page';

test.describe('Checkout', () => {
  test.describe.configure({ mode: 'serial' });

  test('cart is ready', async ({ page }) => {
    await page.goto(practicePage());

    await expect(page.getByTestId('checkout-cart'))
      .toHaveText('Ready');
  });

  test('payment goes through', async ({ page }) => {
    await page.goto(practicePage());

    await page.getByTestId('checkout-pay').click();

    await expect(page.getByTestId('checkout-payment'))
      .toHaveText('Paid');
  });

  test('order is confirmed', async ({ page }) => {
    await page.goto(practicePage());

    await expect(page.getByTestId('checkout-confirm'))
      .toHaveText('Confirmed');
  });
});