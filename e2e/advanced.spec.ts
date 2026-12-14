import { test, expect } from '../fixture/fixtures';

test.describe('Charts', () => {

  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'Charts need Chromium'
  );

  test.beforeEach(async ({ advancedAnnotationsPage }) => {
    await advancedAnnotationsPage.navigate();
  });

  test('revenue chart shows 6 months', async ({
    advancedAnnotationsPage
  }) => {
    await expect(advancedAnnotationsPage.chartBars).toHaveCount(6);
  });
});

test.describe('Settings', () => {

  test.beforeEach(async ({ advancedAnnotationsPage, isMobile }) => {
    test.fixme(isMobile, 'Settings are not on mobile yet');

    await advancedAnnotationsPage.navigate();
  });

  test('turn on email alerts', async ({ advancedAnnotationsPage }) => {
    await advancedAnnotationsPage.enableEmailAlerts();

    await expect(advancedAnnotationsPage.emailAlerts).toBeChecked();
  });
});

test.describe('Reports', {
  annotation: {
    type: 'category',
    description: 'report',
  },
}, () => {

  test.beforeEach(async ({ advancedAnnotationsPage }) => {
    await advancedAnnotationsPage.navigate();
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
  }, async ({ advancedAnnotationsPage }) => {

    test.info().annotations.push({
      type: '_runId',
      description: String(Date.now()),
    });

    await expect(advancedAnnotationsPage.dailyReport).toBeVisible();
  });

  test('full year report @slow', async ({ advancedAnnotationsPage }) => {
    await expect(advancedAnnotationsPage.yearlyReport).toBeVisible();
  });

  test.skip('export to PDF', async ({ advancedAnnotationsPage }) => {
    await advancedAnnotationsPage.exportReport();
  });
});

test('Open advanced annotations practice page', async ({
  page,
  advancedAnnotationsPage
}) => {
  await advancedAnnotationsPage.navigate();

  await expect(page).toHaveURL(/annotations-advanced\/lab/);
});