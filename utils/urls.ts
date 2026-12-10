import { env } from './env';

export const frameworkLoginPage = () =>
  `${env.baseUrl}/testing/framework-setup/login?a=${env.assignmentToken}`;


export const signinPage = () =>
  `${env.baseUrl}/testing/ui-automation/login?a=${env.uiAssignmentToken}`;

export const signupPage = () =>
  `${env.baseUrl}/testing/ui-automation/signup?a=${env.uiAssignmentToken}`;

export const shopPage = () =>
  `${env.baseUrl}/testing/page-objects/shop?a=${env.shopAssignmentToken}`;

export const annotationsPage = () =>
  `${env.baseUrl}/testing/annotations/lab?a=${env.annotationsAssignmentToken}`;

export const crossBrowserShopPage = () =>
  `${env.baseUrl}/testing/cross-browser/shop?a=${env.crossBrowserAssignmentToken}`;

export const advancedFixturesPage = (currency: string) =>
  `${env.baseUrl}/testing/fixtures-advanced/lab?a=${env.fixtureAssignmentToken}&currency=${encodeURIComponent(currency)}`;

export const advancedAnnotationsPage = () =>
  `${env.baseUrl}/testing/annotations-advanced/lab?a=${env.advancedAssignmentToken}`;

export const practicePage = () =>
  `${env.baseUrl}/testing/parallel-runs/lab?a=${env.parallelAssignmentToken}`;

export const parameterizedPage = (query = '') =>
  `${env.baseUrl}/testing/parameterize/lab?a=${env.parameterizedToken}${query}`;

export const timeoutsPage = () =>
    `/testing/timeouts/lab?a=${env.timeoutsAssignmentToken}`;

export const globalSetupPage = () =>
    `/testing/global-setup/lab?a=${env.globalSetupAssignmentToken}`;

export const allureReportsPage = () =>
    `/testing/allure-reports/lab?a=${env.allureAssignmentToken}`;