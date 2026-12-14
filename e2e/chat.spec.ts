import { test, expect } from '../fixture/parameterized-fixtures';

test('welcomes the person', async ({
  parameterizedPage,
  person
}) => {

  await expect(parameterizedPage.chatWelcome)
    .toContainText(person);
});