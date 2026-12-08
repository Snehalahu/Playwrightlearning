
import type { Page, Locator } from '@playwright/test';
import { signupPage } from '../utils/urls';

export class SignupPage {
  private readonly name: Locator;
  private readonly email: Locator;
  private readonly password: Locator;
  private readonly confirmPassword: Locator;
  private readonly terms: Locator;
  private readonly submitButton: Locator;

  readonly nameError: Locator;
  readonly emailError: Locator;
  readonly passwordError: Locator;
  readonly confirmError: Locator;
  readonly termsError: Locator;
  readonly successMessage: Locator;

  constructor(private readonly page: Page) {
    this.name = page.getByTestId('signup-name');
    this.email = page.getByTestId('signup-email');
    this.password = page.getByTestId('signup-password');
    this.confirmPassword = page.getByTestId('signup-confirm');
    this.terms = page.getByTestId('signup-terms');
    this.submitButton = page.getByTestId('signup-submit');

    this.nameError = page.getByTestId('signup-error-name');
    this.emailError = page.getByTestId('signup-error-email');
    this.passwordError = page.getByTestId('signup-error-password');
    this.confirmError = page.getByTestId('signup-error-confirm');
    this.termsError = page.getByTestId('signup-error-terms');
    this.successMessage = page.getByTestId('signup-success');
  }

  async navigate() {
    await this.page.goto(signupPage());
  }

  async fillDetails(
    name: string,
    email: string,
    password: string,
    confirmPassword: string
  ) {
    await this.name.fill(name);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(confirmPassword);
  }

  async acceptTerms() {
    await this.terms.check();
  }

  async submit() {
    await this.submitButton.click();
  }
}

