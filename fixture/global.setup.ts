import { test as setup, expect } from '@playwright/test';
import { MembersPage } from '../pages/MembersPage';
import { env } from '../utils/env';
import { authFile } from '../utils/auth';

setup('sign in', async ({ page }) => {

    const members = new MembersPage(page);

    await members.navigate();

    await members.signIn(
        env.memberUsername,
        env.memberPassword
    );

    await expect(members.memberStatus)
        .toHaveText(`Signed in as ${env.memberUsername}`);

    await page.context().storageState({
        path: authFile
    });
});