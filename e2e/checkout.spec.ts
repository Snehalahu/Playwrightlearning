import { test, expect } from '../fixture/fixtures';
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

