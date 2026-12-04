import type { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}
  async open() {
   await this.page.goto(`https://thedappled.com/testing/page-objects/shop?a=${process.env.ASSIGNMENT_TOKEN}`
);
  }
  async signIn(email: string, password: string) {
    await this.page.getByTestId('shop-email').fill(email);
    await this.page.getByTestId('shop-password').fill(password);
    await this.page.getByTestId('shop-signin').click();
  }
}



