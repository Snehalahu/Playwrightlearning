import {
  parameterizedTest as test,
  expect,
  people
} from '../fixture/parameterized-fixtures';

for (const { name, expected } of people) {

  test(`greets ${name}`, async ({ parameterizedPage }) => {

    await parameterizedPage.greet(name);

    await expect(parameterizedPage.greeting)
      .toHaveText(expected);
  });
}

people.forEach(({ name, expected }) => {

  test.describe(`greeting ${name}`, () => {

    test.beforeEach(async ({ parameterizedPage }) => {

      await parameterizedPage.greet(name);
    });

    test('shows the heading', async ({ parameterizedPage }) => {

      await expect(parameterizedPage.greeting)
        .toHaveText(expected);
    });
  });
});