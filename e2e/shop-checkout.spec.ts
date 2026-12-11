import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

test('checks out two products', async ({
  loginPage,
  productsPage,
  cartPage,
  products,
}) => {

  await loginPage.open();

  await loginPage.signIn(
    env.shopEmail,
    env.shopPassword
  );

  for (const product of products) {
    await productsPage.add(product);
  }

  await productsPage.openCart();
  await cartPage.placeOrder();

  await expect(cartPage.confirmation).toBeVisible();
});