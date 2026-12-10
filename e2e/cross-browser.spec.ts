
import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';
import { products } from '../test-data/products';
test('cross-browser checkout', async ({
  loginPage,
  productsPage,
  cartPage,
}) => {

  await loginPage.openCrossBrowser();

  await loginPage.signIn(
    env.crossBrowserEmail,
    env.crossBrowserPassword
  );

  await productsPage.add(products.mug);
  await productsPage.add(products.notebook);
  await productsPage.openCart();
  await cartPage.placeOrder();

  await expect(cartPage.confirmation).toBeVisible();
});
