import { test, expect } from '../fixture/fixtures';

test.describe('annotations practice page', {
  tag: '@practice',
}, () => {

  test.beforeEach(async ({ annotationsPage, logger }) => {

    logger.info('Navigating to annotations practice page');

    await annotationsPage.navigate();

    logger.info('Navigation completed');
  });

  test('SAVE10 takes 10% off', {
    tag: '@smoke',
    annotation: {
      type: 'issue',
      description: 'SAVE10 gives 20% off',
    },
  }, async ({ annotationsPage, logger }) => {

    test.fail();

    logger.warn('Test is marked as expected to fail due to known issue');

    logger.info('Applying discount coupon SAVE10');

    await annotationsPage.applyCoupon('SAVE10');

    logger.info('Verifying discounted order total');

    await expect(annotationsPage.orderTotal)
      .toHaveText('$72.00');

    logger.warn('Assertion passed despite known issue');
  });

  test('export CSV', {
    tag: '@regression',
  }, async ({ annotationsPage, logger }) => {

    test.slow();

    logger.debug('Slow test annotation enabled');

    logger.info('Starting CSV export');

    await annotationsPage.exportCSV();

    logger.info('Waiting for CSV export to complete');

    await expect(annotationsPage.exportStatus)
      .toHaveText('Export ready', { timeout: 45_000 });

    logger.info('CSV export verified successfully');
  });

  test.fixme('dark-mode export', {
    tag: '@regression',
  }, async () => {});

  test('copy link', {
    tag: '@smoke',
  }, async ({ annotationsPage, browserName, logger }) => {

    logger.debug(`Current browser: ${browserName}`);

    if (browserName === 'webkit') {
      logger.warn('Skipping test because clipboard is not supported on WebKit');
    }

    test.skip(
      browserName === 'webkit',
      'Clipboard is not supported on WebKit'
    );

    test.info().annotations.push({
      type: 'browser',
      description: browserName,
    });

    logger.info('Copying order link');

    await annotationsPage.copyOrderLink();

    logger.info('Verifying copy status');

    await expect(annotationsPage.copyStatus)
      .toHaveText('Link copied');

    logger.info('Order link copied successfully');
  });
});