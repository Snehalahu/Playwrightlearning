import { test as base } from '@playwright/test';

import { EnvLoginPage } from '../pages/EnvLoginPage';
import { SigninPage } from '../pages/SigninPage';
import { SignupPage } from '../pages/SignupPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { AnnotationsPage } from '../pages/AnnotationsPage';
import { AdvancedAnnotationsPage } from '../pages/AdvancedAnnotationsPage';
import { ParallelRunsPage } from '../pages/ParallelRunsPage';
import { MembersPage } from '../pages/MembersPage';
import { AllureCheckoutPage } from '../pages/AllureCheckoutPage';

import { products } from '../test-data/products';
import { checkoutData, allureMetadata } from '../test-data/allure-data';
import { Logger } from '../utils/logger';
type MyFixtures = {
  envLoginPage: EnvLoginPage;
  signinPage: SigninPage;
  signupPage: SignupPage;
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  annotationsPage: AnnotationsPage;
  advancedAnnotationsPage: AdvancedAnnotationsPage;
  parallelRunsPage: ParallelRunsPage;
  membersPage: MembersPage;
  allureCheckoutPage: AllureCheckoutPage;
  logger: Logger;
  products: typeof products;
  checkoutData: typeof checkoutData;
  allureMetadata: typeof allureMetadata;
};

export const test = base.extend<MyFixtures>({

  envLoginPage: async ({ page }, use) => {
    await use(new EnvLoginPage(page));
  },

  signinPage: async ({ page }, use) => {
    await use(new SigninPage(page));
  },

  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  annotationsPage: async ({ page }, use) => {
    await use(new AnnotationsPage(page));
  },

  advancedAnnotationsPage: async ({ page }, use) => {
    await use(new AdvancedAnnotationsPage(page));
  },

  parallelRunsPage: async ({ page }, use) => {
    await use(new ParallelRunsPage(page));
  },

  membersPage: async ({ page }, use) => {
    await use(new MembersPage(page));
  },

  allureCheckoutPage: async ({ page }, use) => {
    await use(new AllureCheckoutPage(page));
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
  logger: async ({}, use) => {
    await use(new Logger());
  },
});

export { expect } from '@playwright/test';