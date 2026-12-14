import { test, expect } from '../fixture/fixtures';

test.describe('annotations practice page', {
  tag: '@practice',
}, () => {

  test.beforeEach(async ({ annotationsPage }) => {
    await annotationsPage.navigate();
  });

  test('SAVE10 takes 10% off', {
    tag: '@smoke',
    annotation: {
      type: 'issue',
      description: 'SAVE10 gives 20% off',
    },
  }, async ({ annotationsPage }) => {

    test.fail();

    await annotationsPage.applyCoupon('SAVE10');

    await expect(annotationsPage.orderTotal)
      .toHaveText('$72.00');
  });

  test('export CSV', {
    tag: '@regression',
  }, async ({ annotationsPage }) => {

    test.slow();

    await annotationsPage.exportCSV();

    await expect(annotationsPage.exportStatus)
      .toHaveText('Export ready', { timeout: 45_000 });
  });

  test.fixme('dark-mode export', {
    tag: '@regression',
  }, async () => {});

  test('copy link', {
    tag: '@smoke',
  }, async ({ annotationsPage, browserName }) => {

    test.skip(
      browserName === 'webkit',
      'Clipboard is not supported on WebKit'
    );

    test.info().annotations.push({
      type: 'browser',
      description: browserName,
    });

    await annotationsPage.copyOrderLink();

    await expect(annotationsPage.copyStatus)
      .toHaveText('Link copied');
  });
});