
import dotenv from 'dotenv';
import path from 'path';
import { defineConfig, devices } from '@playwright/test';

import type { TestOptions } from './fixture/parameterized-fixtures';
import type { MyOptions } from './fixture/advanced/shop';

dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig<MyOptions & TestOptions>({

  testDir: './e2e',
  timeout: 30 * 1000,
  globalTimeout: 10 * 60_000,

expect: {
    timeout: 5_000,
},
  fullyParallel: true,
  forbidOnly: !!process.env.CI,

  workers: process.env.CI ? 2 : undefined,
  maxFailures: process.env.CI ? 10 : undefined,
  retries: process.env.CI ? 1 : 0,

  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    headless: true,
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },

  projects: [

    // Previous assignments
    {
      name: 'default',
      testIgnore: [
        '**/chat.spec.ts',
        '**/cross-browser.spec.ts',
        '**/advanced-fixtures.spec.ts',
        '**/advanced.spec.ts',
      ],
      use: {
        browserName: 'chromium',
      },
    },

    // Parameterized Tests
    {
      name: 'alice',
      testMatch: '**/chat.spec.ts',
      use: {
        person: 'Alice',
      },
    },

    {
      name: 'bob',
      testMatch: '**/chat.spec.ts',
      use: {
        person: 'Bob',
      },
    },

    // Cross-Browser Testing + Advanced Annotations
    {
      name: 'chromium',
      testMatch: [
        '**/cross-browser.spec.ts',
        '**/advanced.spec.ts',
      ],
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'firefox',
      testMatch: [
        '**/cross-browser.spec.ts',
        '**/advanced.spec.ts',
      ],
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    // Cross-Browser Testing + Basic Annotations
    {
      name: 'webkit',
      testMatch: [
        '**/cross-browser.spec.ts',
        '**/practice-page.spec.ts',
      ],
      use: {
        ...devices['Desktop Safari'],
      },
    },

    // Advanced Fixtures
    {
      name: 'usd',
      testMatch: '**/advanced-fixtures.spec.ts',
      use: {
        browserName: 'chromium',
        currency: 'USD',
      },
    },

    {
      name: 'eu',
      testMatch: '**/advanced-fixtures.spec.ts',
      use: {
        browserName: 'chromium',
        currency: 'EUR',
      },
    },

    // Advanced Annotations - Mobile
    {
      name: 'mobile',
      testMatch: '**/advanced.spec.ts',
      use: {
        ...devices['Pixel 7'],
      },
    },

  ],
});
