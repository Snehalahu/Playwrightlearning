import { test, expect } from '../fixture/advanced';

test('sign up with the worker account', async ({ shop, account }) => {

  await shop.signUp(account.email);

  await expect(shop.signedInAs).toHaveText(account.email);
});

test('prices use the project currency', async ({ shop, currency }) => {

  await expect(shop.storeCurrency).toHaveText(currency);
});