
import type { Page, Locator } from '@playwright/test';
import { signinPage } from '../utils/urls';

export class SigninPage {

  private readonly email: Locator;
  private readonly password: Locator;
  private readonly togglePassword: Locator;
  private readonly rememberMe: Locator;
  private readonly submitButton: Locator;

  readonly successMessage: Locator;
  readonly errorMessage: Locator;
  readonly emailError: Locator;
  readonly passwordError: Locator;

  constructor(private readonly page: Page) {
    this.email = page.getByTestId('login-email');
    this.password = page.getByTestId('login-password');
    this.togglePassword = page.getByTestId('login-toggle-password');
    this.rememberMe = page.getByTestId('login-remember');
    this.submitButton = page.getByTestId('login-submit');

    this.successMessage = page.getByTestId('login-success');
    this.errorMessage = page.getByTestId('login-error');
    this.emailError = page.getByTestId('login-error-email');
    this.passwordError = page.getByTestId('login-error-password');
  }

  async navigate() {
    await this.page.goto(signinPage());
  }

  async fillCredentials(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
  }

  async showPassword() {
    await this.togglePassword.click();
  }

  async enableRememberMe() {
    await this.rememberMe.check();
  }

  async submit() {
    await this.submitButton.click();
  }
}