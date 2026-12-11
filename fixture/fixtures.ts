import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

export const products = {
  mug: 'Bug Hunter Mug',
  notebook: 'Testing Notebook',
};

export const checkoutData = {
  plan: 'team',
  coupon: 'SAVE10',
  expectedTotal: '$36.00',
};

export const allureMetadata = {
  epic: 'Shop',
  feature: 'Checkout',
  story: 'Apply a coupon',
  severity: 'critical',
  owner: 'qa-team',
} as const;

type MyFixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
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
});

export { expect } from '@playwright/test';