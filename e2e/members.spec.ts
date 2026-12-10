import { test, expect } from '@playwright/test';
import { MembersPage } from '../pages/MembersPage';

test('opens the account already signed in', async ({ page }) => {

    const members = new MembersPage(page);

    await members.navigate();

    await expect(members.sessionSource)
        .toHaveText('Restored from saved state');
});