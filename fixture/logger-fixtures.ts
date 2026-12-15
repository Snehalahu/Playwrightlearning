import { test as base } from '@playwright/test';
import { Logger } from '../utils/logger';
import { appendFileSync } from 'node:fs';
type LoggerFixtures = {
  logger: Logger;
};

export const loggerTest = base.extend<LoggerFixtures>({

  logger: async ({}, use) => {
    await use(new Logger());
  },
});