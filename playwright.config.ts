
import dotenv from 'dotenv';
import path from 'path';
import { defineConfig, devices } from '@playwright/test';

import type { TestOptions } from './fixture/parameterized-fixtures';
import type { MyOptions } from './fixture/advanced/shop';

dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig<MyOptions & TestOptions>({

  testDir: './e2e',
  timeout: 60 * 1000,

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
  },

  projects: [

    // Default project
    {
      name: 'default',
      testIgnore: '**/chat.spec.ts',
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

    // Annotations - WebKit conditional skip
    {
      name: 'webkit',
      testMatch: '**/practice-page.spec.ts',
      use: {
        ...devices['Desktop Safari'],
      },
    },

  ],
});
