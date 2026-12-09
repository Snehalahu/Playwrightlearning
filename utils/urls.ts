import { env } from './env';

export const frameworkLoginPage = () =>
  `${env.baseUrl}/testing/framework-setup/login?a=${env.assignmentToken}`;


export const signinPage = () =>
  `${env.baseUrl}/testing/ui-automation/login?a=${env.uiAssignmentToken}`;

export const signupPage = () =>
  `${env.baseUrl}/testing/ui-automation/signup?a=${env.uiAssignmentToken}`;

export const shopPage = () =>
  `${env.baseUrl}/testing/page-objects/shop?a=${env.shopAssignmentToken}`;
export const advancedAnnotationsPage = () =>
  `${env.baseUrl}/testing/annotations-advanced/lab?a=${env.advancedAssignmentToken}`;

export const parameterizedPage = (query = '') =>
  `/testing/parameterize/lab?a=${process.env.PARAMETERIZED_TOKEN}${query}`;
export const practicePage = () =>
  `/testing/parallel-runs/lab?a=${process.env.PARALLEL_ASSIGNMENT_TOKEN}`;
export const annotationsPage = () =>
  `${env.baseUrl}/testing/annotations/lab?a=${env.annotationsAssignmentToken}`;
export const crossBrowserShopPage = () =>
  `${env.baseUrl}/testing/cross-browser/shop?a=${env.crossBrowserAssignmentToken}`;
export const advancedFixturesPage = (currency: string) =>
  `${env.baseUrl}/testing/fixtures-advanced/lab?a=${env.fixtureAssignmentToken}&currency=${encodeURIComponent(currency)}`;