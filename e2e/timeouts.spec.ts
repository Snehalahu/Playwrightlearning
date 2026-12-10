import { test, expect } from '../fixture/timeout-fixtures';

test('builds the sales report', async ({ signedIn }) => {

    await signedIn.buildReport();

    await expect(signedIn.reportStatus).toHaveText(
        'Report ready',
        { timeout: 10_000 }
    );

});

test('exports the CSV', async ({ signedIn }) => {

    test.slow();

    await signedIn.exportCsv();

    await expect(signedIn.exportStatus).toHaveText(
        'Export finished',
        { timeout: 45_000 }
    );

});