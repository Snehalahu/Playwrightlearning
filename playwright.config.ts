import { authFile } from './utils/auth';
import dotenv from 'dotenv';
import path from 'path';
import { defineConfig, devices } from '@playwright/test';

import type { TestOptions } from './fixture/parameterized-fixtures';
import type { MyOptions } from './fixture/advanced/shop';

dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig<MyOptions & TestOptions>({

  testDir: './e2e',

  timeout: 30 * 1000,
 globalTimeout: process.env.CI ? 30 * 60_000 : 0,

  expect: {
    timeout: 5_000,
  },

  fullyParallel: true,
  forbidOnly: !!process.env.CI,

  workers: process.env.CI ? 2 : undefined,
  maxFailures: process.env.CI ? 10 : undefined,
  retries: process.env.CI ? 1 : 0,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', {
        resultsDir: 'allure-results',
    }],
],

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    headless: true,
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
    screenshot: 'on',
  },

  projects: [

    {
      name: 'setup',
      testDir: './fixture',
      testMatch: /global\.setup\.ts/,
      teardown: 'cleanup',
    },

    {
      name: 'default',
      dependencies: ['setup'],
      testIgnore: [
        '**/chat.spec.ts',
        '**/cross-browser.spec.ts',
        '**/advanced-fixtures.spec.ts',
        '**/advanced.spec.ts',
        '**/members.spec.ts',
      ],
      use: {
        browserName: 'chromium',
      },
    },

    {
      name: 'alice',
      dependencies: ['setup'],
      testMatch: '**/chat.spec.ts',
      use: {
        person: 'Alice',
      },
    },

    {
      name: 'bob',
      dependencies: ['setup'],
      testMatch: '**/chat.spec.ts',
      use: {
        person: 'Bob',
      },
    },

    {
  name: 'chromium',

  dependencies: ['setup'],

  testMatch: [
    '**/cross-browser.spec.ts',
    '**/advanced.spec.ts',
    '**/practice-page.spec.ts',
  ],

  use: {
    ...devices['Desktop Chrome'],
  },
},

   {
  name: 'firefox',

  dependencies: ['setup'],

  testMatch: [
    '**/cross-browser.spec.ts',
    '**/advanced.spec.ts',
    '**/Signin.spec.ts',
    '**/Signup.spec.ts',
    '**/practice-page.spec.ts',
    '**/allure.spec.ts',
    '**/greet.spec.ts',
  ],

  use: {
    ...devices['Desktop Firefox'],
  },
},

   {
  name: 'webkit',

  dependencies: ['setup'],

  testMatch: [
    '**/cross-browser.spec.ts',
    '**/practice-page.spec.ts',
    '**/Signin.spec.ts',
    '**/Signup.spec.ts',
    '**/allure.spec.ts',
    '**/greet.spec.ts',
  ],

  use: {
    ...devices['Desktop Safari'],
  },
},
    {
      name: 'usd',
      dependencies: ['setup'],
      testMatch: '**/advanced-fixtures.spec.ts',
      use: {
        browserName: 'chromium',
        currency: 'USD',
      },
    },

    {
      name: 'eu',
      dependencies: ['setup'],
      testMatch: '**/advanced-fixtures.spec.ts',
      use: {
        browserName: 'chromium',
        currency: 'EUR',
      },
    },

    {
      name: 'mobile',
      dependencies: ['setup'],
      testMatch: '**/advanced.spec.ts',
      use: {
        ...devices['Pixel 7'],
      },
    },

    {
      name: 'members',
      dependencies: ['setup'],
      testMatch: '**/members.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        storageState: authFile,
      },
    },

    {
      name: 'cleanup',
      testDir: './fixture',
      testMatch: /global\.teardown\.ts/,
      use: {
        storageState: authFile,
      },
    },

  ],
});