
import { test } from '../fixture/parameterized-fixtures';
import { expect } from '@playwright/test';

test('welcomes the person', async ({ page, person }) => {
  await expect(page.getByTestId('chat-welcome'))
    .toContainText(person);
});
