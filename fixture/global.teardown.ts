import { test as teardown } from '@playwright/test';
import { MembersPage } from '../pages/MembersPage';

teardown('sign out', async ({ page }) => {

    const members = new MembersPage(page);

    await members.navigate();

    await members.signOut();
});