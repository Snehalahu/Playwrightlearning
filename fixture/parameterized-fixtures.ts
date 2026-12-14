import { test as base } from '@playwright/test';
import { ParameterizedPage } from '../pages/ParameterizedPage';

import { people } from '../test-data/people';

import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

type ParameterizedFixtures = {
  parameterizedPage: ParameterizedPage;
};

export type TestOptions = {
  person: string;
};

type Coupon = {
  code: string;
  expected: string;
};

export function loadCoupons(): Coupon[] {
  return parse<Coupon>(
    fs.readFileSync(
      path.join(__dirname, '../test-data/coupons.csv'),
      'utf-8'
    ),
    {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    }
  );
}

export const parameterizedTest = base.extend<ParameterizedFixtures>({

  parameterizedPage: async ({ page }, use) => {
    await use(new ParameterizedPage(page));
  },
});

export const test = parameterizedTest.extend<TestOptions>({

  person: ['John', { option: true }],

  page: async ({ page, person }, use, testInfo) => {
    const chat = new ParameterizedPage(page);

    testInfo.annotations.push({
      type: 'person',
      description: person,
    });

    await chat.navigate();
    await chat.joinChat(person);

    await use(page);
  },
});

export { people };
export { expect } from '@playwright/test';