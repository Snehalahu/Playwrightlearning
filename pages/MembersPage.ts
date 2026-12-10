import type { Page, Locator } from '@playwright/test';
import { globalSetupPage } from '../utils/urls';

export class MembersPage {

    private readonly username: Locator;
    private readonly password: Locator;
    private readonly signInButton: Locator;
    private readonly signOutButton: Locator;

    readonly memberStatus: Locator;
    readonly sessionSource: Locator;

    constructor(private readonly page: Page) {

        this.username = page.getByLabel('User Name');
        this.password = page.getByLabel('Password');

        this.signInButton = page.getByTestId('member-sign-in');
        this.signOutButton = page.getByTestId('member-sign-out');

        this.memberStatus = page.getByTestId('member-status');
        this.sessionSource = page.getByTestId('session-source');
    }

    async navigate() {
        await this.page.goto(globalSetupPage());
    }

    async signIn(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInButton.click();
    }

    async signOut() {
        await this.signOutButton.click();
    }
}