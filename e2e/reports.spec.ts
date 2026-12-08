
import { test, expect } from '@playwright/test';
import { ParallelRunsPage } from '../pages/ParallelRunsPage';

test.describe('Parallel reports', () => {

  test.describe.configure({ mode: 'parallel' });

  for (const name of ['daily', 'weekly', 'monthly', 'yearly']) {

    test(`${name} report`, async ({ page }) => {

      const reports = new ParallelRunsPage(page);

      await reports.navigate();
      await reports.generateReport(name);

      await expect(reports.reportStatus(name))
        .toHaveText('Ready');

    });
  }
});
