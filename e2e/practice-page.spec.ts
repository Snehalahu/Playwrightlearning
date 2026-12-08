
import { test, expect } from '@playwright/test';
import { AnnotationsPage } from '../pages/AnnotationsPage';

test.describe('annotations practice page', {
  tag: '@practice',
}, () => {

  let annotations: AnnotationsPage;

  test.beforeEach(async ({ page }) => {
    annotations = new AnnotationsPage(page);
    await annotations.navigate();
  });

  test('SAVE10 takes 10% off', {
    tag: '@smoke',
    annotation: {
      type: 'issue',
      description: 'SAVE10 gives 20% off',
    },
  }, async () => {

    test.fail();

    await annotations.applyCoupon('SAVE10');

    await expect(annotations.orderTotal)
      .toHaveText('$72.00');
  });

  test('export CSV', {
    tag: '@regression',
  }, async () => {

    test.slow();

    await annotations.exportCSV();

    await expect(annotations.exportStatus)
      .toHaveText('Export ready', { timeout: 45_000 });
  });

  test.fixme('dark-mode export', {
    tag: '@regression',
  }, async () => {});

  test('copy link', {
    tag: '@smoke',
  }, async ({ browserName }) => {

    test.skip(
      browserName === 'webkit',
      'Clipboard is not supported on WebKit'
    );

    test.info().annotations.push({
      type: 'browser',
      description: browserName,
    });

    await annotations.copyOrderLink();

    await expect(annotations.copyStatus)
      .toHaveText('Link copied');
  });
});
