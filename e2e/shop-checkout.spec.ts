import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

test('checks out two products', async ({loginPage, productsPage,cartPage, products, logger,}) => {

  logger.info('Starting checkout test');

  logger.info('Opening shopping website');

  await loginPage.open();

  logger.info('Signing in with valid credentials');

  await loginPage.signIn(
    env.shopEmail,
    env.shopPassword
  );

  logger.info('Sign-in operation completed');

  for (const product of products) {

    logger.info(`Adding product to cart: ${product}`);

    await productsPage.add(product);

    logger.info(`Product added successfully: ${product}`);
  }

  logger.info('Opening shopping cart');

  await productsPage.openCart();

  logger.info('Placing the order');

  await cartPage.placeOrder();

  logger.info('Verifying order confirmation');

  await expect(cartPage.confirmation).toBeVisible();

  logger.info('Checkout verified successfully');
});