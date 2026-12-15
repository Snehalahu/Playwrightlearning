import { test as setup, expect } from './fixtures';
import { env, authFile } from '../utils/env';


setup('sign in', async ({ page, membersPage }) => {

    await membersPage.navigate();

    await membersPage.signIn(
        env.memberUsername,
        env.memberPassword
    );

    await expect(membersPage.memberStatus)
        .toHaveText(`Signed in as ${env.memberUsername}`);

    await page.context().storageState({
        path: authFile
    });
});