
import { test, expect } from '@playwright/test';
import { parameterizedPage } from '../utils/urls';

const people = [
  { name: 'Alice', expected: 'Hello, Alice!' },
  { name: 'Bob', expected: 'Hello, Bob!' },
  { name: 'Charlie', expected: 'Hello, Charlie!' },
];

for (const { name, expected } of people) {
  test(`greets ${name}`, async ({ page }) => {
    await page.goto(parameterizedPage(`&name=${name}`));

    await expect(page.getByTestId('greeting'))
      .toHaveText(expected);
  });
}
for (const { name, expected } of people) {
  test.describe(`greeting ${name}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(parameterizedPage(`&name=${name}`));
    });

    test('shows the heading', async ({ page }) => {
      await expect(page.getByTestId('greeting'))
        .toHaveText(expected);
    });
  });
}
