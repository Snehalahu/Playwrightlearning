import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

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

 await productsPage.add('Bug Hunter Mug');
await productsPage.add('Testing Notebook');

  await productsPage.openCart();
  await cartPage.placeOrder();

  await expect(cartPage.confirmation).toBeVisible();
});