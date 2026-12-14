import { test as base } from '@playwright/test';
import { TimeoutsPage } from '../pages/TimeoutsPage';

type TimeoutFixtures = {
    signedIn: TimeoutsPage;
};

export const test = base.extend<TimeoutFixtures>({

    signedIn: [
        async ({ page }, use) => {

            const lab = new TimeoutsPage(page);

            await lab.navigate();

            await lab.signIn();

            await lab.signedInStatus.waitFor({
                timeout: 5_000
            });

            await use(lab);
        },
        { timeout: 20_000 }
    ],

});

export { expect } from '@playwright/test';
