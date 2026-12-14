import { test, expect } from '../fixture/fixtures';

test('opens the account already signed in',
    async ({ membersPage }) => {

        await membersPage.navigate();

        await expect(membersPage.sessionSource)
            .toHaveText('Restored from saved state');
    }
);