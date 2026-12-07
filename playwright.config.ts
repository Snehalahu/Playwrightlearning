import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });
import type { TestOptions } from './e2e/parameterized-fixtures';
import { defineConfig, devices } from '@playwright/test';
import type { MyOptions } from './fixture/advanced/shop';
dotenv.config({
  path: path.resolve(__dirname, '.env'),
});
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
import 'dotenv/config';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**npx playwright test --ui
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig<MyOptions & TestOptions>({
  timeout:60*1000,
  testDir: './e2e',
 // testMatch: [
 // '**/reports.spec.ts',
 // '**/orders.spec.ts',
 // '**/checkout.spec.ts',
//],
  /* Run tests in files in parallel */
fullyParallel: true,
workers: process.env.CI ? 2 : undefined,
maxFailures: process.env.CI ? 10 : undefined,
  //fullyParallel: true,

  //workers: 2,
  // /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  // /* Retry on CI only */
   retries: process.env.CI ? 1 : 0,
  // /* Opt out of parallel tests on CI. */
  // workers: process.env.CI ? 2 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
       baseURL: process.env.BASE_URL,
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    headless:true,
  },

  /* Configure projects for major browsers */
  projects: [
     {
    name: 'alice',
    use: {
      person: 'Alice',
    },
  },
  {
    name: 'bob',
    use: {
      person: 'Bob',
    },
  },
    /*{
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
     name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
   },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'] },
    },*/
  ],
});

   // {
   //  name: 'webkit',
    // use: { ...devices['Desktop Safari'] },
  // },*/
 /*  {
    name: 'usd',
    use: {
      currency: 'USD',
    },
  },
  {
    name: 'eu',
    use: {
      currency: 'EUR',
    },
  },
    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  //],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },

  
//});
