import { test as teardown } from './fixtures';

teardown('sign out', async ({ membersPage }) => {

    await membersPage.navigate();

    await membersPage.signOut();
});