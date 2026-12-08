
import { test, expect } from '../fixture/advanced';
import { AdvancedFixturesPage } from '../pages/AdvancedFixturesPage';

test('sign up with the worker account', async ({ page, account }) => {

  const shop = new AdvancedFixturesPage(page);

  await shop.signUp(account.email);

  await expect(shop.signedInAs).toHaveText(account.email);
});

test('prices use the project currency', async ({ page, currency }) => {

  const shop = new AdvancedFixturesPage(page);

  await expect(shop.storeCurrency).toHaveText(currency);
});
