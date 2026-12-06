import { test, expect } from '@playwright/test';
import { practicePage } from './practice-page';

test('create an order', async ({ page }, testInfo) => {
 const id = `order-${testInfo.testId}`;

  testInfo.annotations.push({
    type: 'order',
    description: id,
  });

  await page.goto(practicePage());

  await page.getByTestId('order-id').fill(id);
  await page.getByTestId('order-create').click();

  await expect(page.getByTestId('order-result'))
    .toHaveText(`Order ${id} created`);
});
test('create another order', async ({ page }, testInfo) => {
  const id = `order-${testInfo.testId}`;

  testInfo.annotations.push({
    type: 'order',
    description: id,
  });

  await page.goto(practicePage());

  await page.getByTestId('order-id').fill(id);
  await page.getByTestId('order-create').click();

  await expect(page.getByTestId('order-result'))
    .toHaveText(`Order ${id} created`);
});