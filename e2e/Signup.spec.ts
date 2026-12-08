
import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';
import { env } from '../utils/env';

test.describe('Sign Up', () => {
  let signup: SignupPage;

  test.beforeEach(async ({ page }) => {
    signup = new SignupPage(page);
    await signup.navigate();
  });

  test('Empty form shows all five field errors', async () => {
    await signup.submit();

    await expect(signup.nameError).toBeVisible();
    await expect(signup.emailError).toBeVisible();
    await expect(signup.passwordError).toBeVisible();
    await expect(signup.confirmError).toBeVisible();
    await expect(signup.termsError).toBeVisible();
  });

  test('Mismatched passwords show an error', async () => {
    await signup.fillDetails(
      env.uiSignupName,
      env.uiSignupEmail,
      env.uiSignupPassword,
      `${env.uiSignupPassword}-invalid`
    );

    await signup.acceptTerms();
    await signup.submit();

    await expect(signup.confirmError).toBeVisible();
  });

  test('Valid details + terms show the success message', async () => {
    await signup.fillDetails(
      env.uiSignupName,
      env.uiSignupEmail,
      env.uiSignupPassword,
      env.uiSignupPassword
    );

    await signup.acceptTerms();
    await signup.submit();

    await expect(signup.successMessage).toBeVisible();
  });
});
