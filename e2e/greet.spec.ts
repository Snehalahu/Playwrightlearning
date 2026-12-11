import { test, expect } from '@playwright/test';
import { ParameterizedPage } from '../pages/ParameterizedPage';
import { people } from '../fixture/parameterized-fixtures';

for (const { name, expected } of people) {

    test(`greets ${name}`, async ({ page }) => {

        const lab = new ParameterizedPage(page);

        await lab.greet(name);

        await expect(lab.greeting).toHaveText(expected);
    });
}
people.forEach(({ name, expected }) => {

    test.describe(`greeting ${name}`, () => {

        let lab: ParameterizedPage;

        test.beforeEach(async ({ page }) => {

            lab = new ParameterizedPage(page);

            await lab.greet(name);
        });

        test('shows the heading', async () => {

            await expect(lab.greeting).toHaveText(expected);
        });
    });
});