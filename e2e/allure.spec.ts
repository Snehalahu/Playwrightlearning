import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';

import { AllureCheckoutPage } from '../pages/AllureCheckoutPage';
import { checkoutData, allureMetadata } from '../test-data/allure-data';

test('applies coupon and verifies checkout receipt', async ({ page }) => {

    const checkout = new AllureCheckoutPage(page);

    await allure.epic(allureMetadata.epic);
    await allure.feature(allureMetadata.feature);
    await allure.story(allureMetadata.story);
    await allure.severity(allureMetadata.severity);
    await allure.owner(allureMetadata.owner);

    await checkout.navigate();

    await allure.step('Choose the plan', async () => {

        await checkout.selectPlan(checkoutData.plan);

    });

    await allure.step('Place the order', async () => {

        await allure.step('Apply coupon', async () => {

            await checkout.applyCoupon(checkoutData.coupon);

        });

        await allure.step('Pay', async () => {

            await checkout.placeOrder();

        });

    });

    await allure.step('Verify receipt total', async () => {

        await expect(checkout.receiptTotal)
            .toHaveText(checkoutData.expectedTotal);

    });

    await allure.attachment(
        'receipt',
        await checkout.captureReceipt(),
        'image/png'
    );
});