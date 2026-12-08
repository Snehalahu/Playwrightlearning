
import { test, expect } from '@playwright/test';
import { ParallelRunsPage } from '../pages/ParallelRunsPage';

const testCases = [
  'create an order',
  'create another order',
];

for (const title of testCases) {
  test(title, async ({ page }, testInfo) => {

    const orders = new ParallelRunsPage(page);
    const id = `order-${testInfo.testId}`;

    testInfo.annotations.push({
      type: 'order',
      description: id,
    });

    await orders.navigate();
    await orders.createOrder(id);

    await expect(orders.orderResult)
      .toHaveText(`Order ${id} created`);
  });
}
