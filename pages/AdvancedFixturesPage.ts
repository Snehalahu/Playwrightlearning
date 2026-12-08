
import type { Page, Locator } from '@playwright/test';

export class AdvancedFixturesPage {

  private readonly signupEmail: Locator;
  private readonly signupSubmit: Locator;

  readonly signedInAs: Locator;
  readonly storeCurrency: Locator;

  constructor(page: Page) {
    this.signupEmail = page.getByTestId('signup-email');
    this.signupSubmit = page.getByTestId('signup-submit');

    this.signedInAs = page.getByTestId('signed-in-as');
    this.storeCurrency = page.getByTestId('store-currency');
  }

  async signUp(email: string) {
    await this.signupEmail.fill(email);
    await this.signupSubmit.click();
  }
}
