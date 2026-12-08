
import type { Page, Locator } from '@playwright/test';
import { advancedAnnotationsPage } from '../utils/urls';

export class AdvancedAnnotationsPage {

  readonly chartBars: Locator;
  readonly emailAlerts: Locator;
  readonly dailyReport: Locator;
  readonly yearlyReport: Locator;

  private readonly exportButton: Locator;

  constructor(private readonly page: Page) {
    this.chartBars = page.getByTestId('chart-bar');
    this.emailAlerts = page.getByTestId('setting-email');
    this.dailyReport = page.getByTestId('report-daily');
    this.yearlyReport = page.getByTestId('report-year');
    this.exportButton = page.getByTestId('report-export');
  }

  async navigate() {
    await this.page.goto(advancedAnnotationsPage());
  }

  async enableEmailAlerts() {
    await this.emailAlerts.click();
  }

  async exportReport() {
    await this.exportButton.click();
  }
}
