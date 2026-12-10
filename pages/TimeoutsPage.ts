import type { Page } from '@playwright/test';
import { timeoutsPage } from '../utils/urls';

export class TimeoutsPage {

    constructor(private readonly page: Page) {}

    async navigate() {
        await this.page.goto(timeoutsPage());
    }

    async signIn() {
        await this.page.getByTestId('sign-in').click();
    }

    get signedInStatus() {
        return this.page.getByText('Signed in as tester');
    }

    async buildReport() {
        await this.page.getByTestId('build-report').click();
    }

    get reportStatus() {
        return this.page.getByTestId('report-status');
    }

    async exportCsv() {
        await this.page.getByTestId('export-csv').click();
    }

    get exportStatus() {
        return this.page.getByTestId('export-status');
    }
}