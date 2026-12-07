export const parameterizedPage = (query = '') =>
  `/testing/parameterize/lab?a=${process.env.PARAMETERIZED_TOKEN}${query}`;

export const practicePage = () =>
  `/testing/parallel-runs/lab?a=${process.env.PARALLEL_ASSIGNMENT_TOKEN}`;

export const signinPage = () =>
  `/testing/ui-automation/login?a=${process.env.UI_ASSIGNMENT_TOKEN}`;

export const signupPage = () =>
  `/testing/ui-automation/signup?a=${process.env.UI_ASSIGNMENT_TOKEN}`;

export const shopPage = () =>
  `/testing/cross-browser/shop?a=${process.env.SHOP_ASSIGNMENT_TOKEN}`;

import { env } from './env';
export const frameworkLoginPage = () =>
  `${env.baseUrl}/testing/framework-setup/login?a=${env.assignmentToken}`;

