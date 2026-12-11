import { test as base } from '@playwright/test';
import { ParameterizedPage } from '../pages/ParameterizedPage';

import { people } from '../test-data/people';

export type TestOptions = {
  person: string;
};

export const test = base.extend<TestOptions>({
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