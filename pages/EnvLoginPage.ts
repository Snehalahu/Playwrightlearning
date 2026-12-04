import type { Page, Locator } from '@playwright/test';

export class EnvLoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly errorMessage: Locator;

  constructor(private page: Page) {
    this.email = this.page.getByTestId('env-email');
    this.password = this.page.getByTestId('env-password');
    this.submitButton = this.page.getByTestId('env-submit');
    this.successMessage = this.page.getByRole('status').first();
    this.errorMessage = this.page.getByRole('alert').first();
  }

  async navigate(baseUrl: string) {
    await this.page.goto(baseUrl);
  }

  async signIn(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submitButton.click();
  }
}
