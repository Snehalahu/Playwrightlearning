import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

test.describe('Sign In', () => {

  test.beforeEach(async ({ signinPage }) => {
    await signinPage.navigate();
  });

  test('Empty form shows both field errors', async ({ signinPage }) => {
    await signinPage.submit();

    await expect(signinPage.emailError).toBeVisible();
    await expect(signinPage.passwordError).toBeVisible();
  });

  test('Wrong password shows the error banner', async ({ signinPage }) => {
    await signinPage.fillCredentials(
      env.uiLoginEmail,
      `${env.uiLoginPassword}-invalid`
    );

    await signinPage.submit();

    await expect(signinPage.errorMessage).toBeVisible();
  });

  test('Valid credentials show the welcome message', async ({ signinPage }) => {
    await signinPage.fillCredentials(
      env.uiLoginEmail,
      env.uiLoginPassword
    );

    await signinPage.showPassword();
    await signinPage.enableRememberMe();
    await signinPage.submit();

    await expect(signinPage.successMessage).toBeVisible();
  });
});