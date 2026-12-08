
import type { Page, Locator } from '@playwright/test';
import { parameterizedPage } from '../utils/urls';

export class ParameterizedPage {

  // Greeting locators
  readonly greeting: Locator;

  // Chat locators
  private readonly userName: Locator;
  private readonly enterChat: Locator;
  readonly chatWelcome: Locator;

  // Coupon locators
  private readonly couponCode: Locator;
  private readonly couponApply: Locator;
  readonly couponResult: Locator;

  constructor(private readonly page: Page) {
    this.greeting = page.getByTestId('greeting');

    this.userName = page.getByLabel('User Name');
    this.enterChat = page.getByText('Enter chat room');
    this.chatWelcome = page.getByTestId('chat-welcome');

    this.couponCode = page.getByTestId('coupon-code');
    this.couponApply = page.getByTestId('coupon-apply');
    this.couponResult = page.getByTestId('coupon-result');
  }

  async navigate(query = '') {
    await this.page.goto(parameterizedPage(query));
  }

  async greet(name: string) {
    await this.navigate(`&name=${encodeURIComponent(name)}`);
  }

  async joinChat(person: string) {
    await this.userName.fill(person);
    await this.enterChat.click();
  }

  async applyCoupon(code: string) {
    await this.couponCode.fill(code);
    await this.couponApply.click();
  }
}
