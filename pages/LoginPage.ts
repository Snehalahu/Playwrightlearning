
import type { Page } from '@playwright/test';
import { shopPage } from '../utils/urls';

export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto(shopPage());
  }

  async signIn(email: string, password: string) {
    await this.page.getByTestId('shop-email').fill(email);
    await this.page.getByTestId('shop-password').fill(password);
    await this.page.getByTestId('shop-signin').click();
  }
}
