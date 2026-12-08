
import { test, expect } from '@playwright/test';
import { AdvancedAnnotationsPage } from '../pages/AdvancedAnnotationsPage';

let advanced: AdvancedAnnotationsPage;

test.beforeEach(async ({ page }) => {
  advanced = new AdvancedAnnotationsPage(page);
});

test.describe('Charts', () => {

  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'Charts need Chromium'
  );

  test.beforeEach(async () => {
    await advanced.navigate();
  });

  test('revenue chart shows 6 months', async () => {
    await expect(advanced.chartBars).toHaveCount(6);
  });
});

test.describe('Settings', () => {

  test.beforeEach(async ({ isMobile }) => {
    test.fixme(isMobile, 'Settings are not on mobile yet');

    await advanced.navigate();
  });

  test('turn on email alerts', async () => {
    await advanced.enableEmailAlerts();

    await expect(advanced.emailAlerts).toBeChecked();
  });
});

test.describe('Reports', {
  annotation: {
    type: 'category',
    description: 'report',
  },
}, () => {

  test.beforeEach(async () => {
    await advanced.navigate();
  });

  test('daily summary @fast', {
    annotation: [
      {
        type: 'issue',
        description: 'https://github.com/you/app/issues/58',
      },
      {
        type: 'owner',
        description: 'reports team',
      },
    ],
  }, async () => {

    test.info().annotations.push({
      type: '_runId',
      description: String(Date.now()),
    });

    await expect(advanced.dailyReport).toBeVisible();
  });

  test('full year report @slow', async () => {
    await expect(advanced.yearlyReport).toBeVisible();
  });

  test.skip('export to PDF', async () => {
    await advanced.exportReport();
  });
});

test('Open advanced annotations practice page', async ({ page }) => {
  await advanced.navigate();

  await expect(page).toHaveURL(/annotations-advanced\/lab/);
});
