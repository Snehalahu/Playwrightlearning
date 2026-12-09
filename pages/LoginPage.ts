
import type { Page, Locator } from '@playwright/test';
import { shopPage, crossBrowserShopPage } from '../utils/urls';

export class LoginPage {
  private readonly email: Locator;
  private readonly password: Locator;
  private readonly signInButton: Locator;

  constructor(private readonly page: Page) {
    this.email = page.getByTestId('shop-email');
    this.password = page.getByTestId('shop-password');
    this.signInButton = page.getByTestId('shop-signin');
  }

  async open() {
    await this.page.goto(shopPage());
  }

  async openCrossBrowser() {
    await this.page.goto(crossBrowserShopPage());
  }

  async signIn(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.signInButton.click();
  }
}
