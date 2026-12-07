
import { test, expect } from '@playwright/test';
import { parameterizedPage } from './parameterized-page';
const people = [
  { name: 'Alice', expected: 'Hello, Alice!' },
  { name: 'Bob', expected: 'Hello, Bob!' },
  { name: 'Charlie', expected: 'Hello, Charlie!' },
];

// One test() inside a loop creates three tests.
for (const { name, expected } of people) {
  test(`greets ${name}`, async ({ page }) => {
    await page.goto( parameterizedPage(`&name=${name}`));

    await expect(page.getByTestId('greeting'))
      .toHaveText(expected);
  });
}

// One describe block for each person.
people.forEach(({ name, expected }) => {
  test.describe(`greeting ${name}`, () => {

    test.beforeEach(async ({ page }) => {
      await page.goto( parameterizedPage(`&name=${name}`));
    });

    test('shows the heading', async ({ page }) => {
      await expect(page.getByTestId('greeting'))
        .toHaveText(expected);
    });

  });
});
