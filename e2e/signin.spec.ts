
import { test, expect } from '@playwright/test';
import { SigninPage } from '../pages/SigninPage';
import { env } from '../utils/env';

test.describe('Sign In', () => {
  let signin: SigninPage;

  test.beforeEach(async ({ page }) => {
    signin = new SigninPage(page);
    await signin.navigate();
  });

  test('Empty form shows both field errors', async () => {
    await signin.submit();

    await expect(signin.emailError).toBeVisible();
    await expect(signin.passwordError).toBeVisible();
  });

  test('Wrong password shows the error banner', async () => {
    await signin.fillCredentials(
      env.uiLoginEmail,
      `${env.uiLoginPassword}-invalid`
    );

    await signin.submit();

    await expect(signin.errorMessage).toBeVisible();
  });

  test('Valid credentials show the welcome message', async () => {
    await signin.fillCredentials(
      env.uiLoginEmail,
      env.uiLoginPassword
    );

    await signin.showPassword();
    await signin.enableRememberMe();
    await signin.submit();

    await expect(signin.successMessage).toBeVisible();
  });
});
