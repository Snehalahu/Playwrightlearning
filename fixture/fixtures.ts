import { test as base } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

import { products } from '../test-data/products';
import { checkoutData, allureMetadata } from '../test-data/allure-data';

type MyFixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;

  products: typeof products;
  checkoutData: typeof checkoutData;
  allureMetadata: typeof allureMetadata;
};

export const test = base.extend<MyFixtures>({

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  products: async ({}, use) => {
    await use([...products]);
  },

  checkoutData: async ({}, use) => {
    await use({ ...checkoutData });
  },

  allureMetadata: async ({}, use) => {
    await use({ ...allureMetadata });
  },
});

export { expect } from '@playwright/test';