import { test, expect } from '../fixture/parameterized-fixtures';

test('welcomes the person', async ({ page, person }) => {
  await expect(page.getByTestId('chat-welcome'))
    .toContainText(person);
});
