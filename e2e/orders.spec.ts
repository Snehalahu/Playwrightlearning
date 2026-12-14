import { test, expect } from '../fixture/fixtures';

const testCases = [
  'create an order',
  'create another order',
];

for (const title of testCases) {
  test(title, async ({ parallelRunsPage }, testInfo) => {

    const id = `order-${testInfo.testId}`;

    testInfo.annotations.push({
      type: 'order',
      description: id,
    });

    await parallelRunsPage.navigate();
    await parallelRunsPage.createOrder(id);

    await expect(parallelRunsPage.orderResult)
      .toHaveText(`Order ${id} created`);
  });
}