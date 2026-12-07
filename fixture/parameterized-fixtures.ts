
import { test as base } from '@playwright/test';
import { parameterizedPage } from '../utils/urls';

export type TestOptions = {
  person: string;
};

export const test = base.extend<TestOptions>({
  person: ['John', { option: true }],

  page: async ({ page, person }, use, testInfo) => {
    testInfo.annotations.push({
      type: 'person',
      description: person,
    });

    await page.goto(parameterizedPage());
    await page.getByLabel('User Name').fill(person);
    await page.getByText('Enter chat room').click();

    await use(page);
  },
});

export { expect } from '@playwright/test';
