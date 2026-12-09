
import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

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

  await productsPage.add('Bug Hunter Mug');
  await productsPage.add('Testing Notebook');

  await productsPage.openCart();
  await cartPage.placeOrder();

  await expect(cartPage.confirmation).toBeVisible();
});
