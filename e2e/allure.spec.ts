import { test, expect } from '../fixture/fixtures';
import * as allure from 'allure-js-commons';

test('applies coupon and verifies checkout receipt', async ({
  allureCheckoutPage,
  checkoutData,
  allureMetadata,
}) => {

  await allure.epic(allureMetadata.epic);
  await allure.feature(allureMetadata.feature);
  await allure.story(allureMetadata.story);
  await allure.severity(allureMetadata.severity);
  await allure.owner(allureMetadata.owner);

  await allureCheckoutPage.navigate();

  await allure.step('Choose the plan', async () => {
    await allureCheckoutPage.selectPlan(checkoutData.plan);
  });

  await allure.step('Place the order', async () => {

    await allure.step('Apply coupon', async () => {
      await allureCheckoutPage.applyCoupon(checkoutData.coupon);
    });

    await allure.step('Pay', async () => {
      await allureCheckoutPage.placeOrder();
    });

  });

  await allure.step('Verify receipt total', async () => {
    await expect(allureCheckoutPage.receiptTotal)
      .toHaveText(checkoutData.expectedTotal);
  });

  await allure.attachment(
    'receipt',
    await allureCheckoutPage.captureReceipt(),
    'image/png'
  );
});