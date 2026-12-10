import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';
import { products } from '../test-data/products';
test('checks out two products', async ({
  loginPage,
  productsPage,
  cartPage,
}) => {
  await loginPage.open();

  await loginPage.signIn(
    env.shopEmail,
    env.shopPassword
  );

  await productsPage.add(products.mug);
  await productsPage.add(products.notebook);

  await productsPage.openCart();
  await cartPage.placeOrder();

  await expect(cartPage.confirmation).toBeVisible();
});