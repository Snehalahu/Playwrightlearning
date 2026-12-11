import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

test('cross-browser checkout', async ({
  loginPage,
  productsPage,
  cartPage,
  products,
}) => {

  await loginPage.openCrossBrowser();

  await loginPage.signIn(
    env.crossBrowserEmail,
    env.crossBrowserPassword
  );

  for (const product of products) {
    await productsPage.add(product);
  }

  await productsPage.openCart();
  await cartPage.placeOrder();

  await expect(cartPage.confirmation).toBeVisible();
});