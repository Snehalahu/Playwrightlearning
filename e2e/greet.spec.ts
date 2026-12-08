
import { test, expect } from '@playwright/test';
import { ParameterizedPage } from '../pages/ParameterizedPage';

const people = [
  { name: 'Alice', expected: 'Hello, Alice!' },
  { name: 'Bob', expected: 'Hello, Bob!' },
  { name: 'Charlie', expected: 'Hello, Charlie!' },
];

// Loop-based parameterization
for (const { name, expected } of people) {
  test(`greets ${name}`, async ({ page }) => {
    const greeter = new ParameterizedPage(page);

    await greeter.greet(name);
    await expect(greeter.greeting).toHaveText(expected);
  });
}

// Describe-based parameterization
for (const { name, expected } of people) {
  test.describe(`greeting ${name}`, () => {
    let greeter: ParameterizedPage;

    test.beforeEach(async ({ page }) => {
      greeter = new ParameterizedPage(page);
      await greeter.greet(name);
    });

    test('shows the heading', async () => {
      await expect(greeter.greeting).toHaveText(expected);
    });
  });
}
