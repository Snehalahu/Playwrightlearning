
import type { Page, Locator } from '@playwright/test';
import { frameworkLoginPage } from '../utils/urls';

export class EnvLoginPage {
  private readonly email: Locator;
  private readonly password: Locator;
  private readonly submitButton: Locator;

  readonly successMessage: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.email = page.getByTestId('env-email');
    this.password = page.getByTestId('env-password');
    this.submitButton = page.getByTestId('env-submit');

    this.successMessage = page.getByRole('status').first();
    this.errorMessage = page.getByRole('alert').first();
  }

  async navigate() {
  await this.page.goto(frameworkLoginPage());
}

  async signIn(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submitButton.click();
  }
}
