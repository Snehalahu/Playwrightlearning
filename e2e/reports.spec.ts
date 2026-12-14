import { test, expect } from '../fixture/fixtures';

test.describe('Parallel reports', () => {

  test.describe.configure({ mode: 'parallel' });

  for (const name of ['daily', 'weekly', 'monthly', 'yearly']) {

    test(`${name} report`, async ({ parallelRunsPage }) => {

      await parallelRunsPage.navigate();
      await parallelRunsPage.generateReport(name);

      await expect(parallelRunsPage.reportStatus(name))
        .toHaveText('Ready');

    });
  }
});