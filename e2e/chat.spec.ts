
import { test, expect } from '../fixture/parameterized-fixtures';
import { ParameterizedPage } from '../pages/ParameterizedPage';

test('welcomes the person', async ({ page, person }) => {
  const chat = new ParameterizedPage(page);

  await expect(chat.chatWelcome).toContainText(person);
});
