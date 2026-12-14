import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

test.describe('Sign Up', () => {

  test.beforeEach(async ({ signupPage }) => {
    await signupPage.navigate();
  });

  test('Empty form shows all five field errors', async ({ signupPage }) => {
    await signupPage.submit();

    await expect(signupPage.nameError).toBeVisible();
    await expect(signupPage.emailError).toBeVisible();
    await expect(signupPage.passwordError).toBeVisible();
    await expect(signupPage.confirmError).toBeVisible();
    await expect(signupPage.termsError).toBeVisible();
  });

  test('Mismatched passwords show an error', async ({ signupPage }) => {
    await signupPage.fillDetails(
      env.uiSignupName,
      env.uiSignupEmail,
      env.uiSignupPassword,
      `${env.uiSignupPassword}-invalid`
    );

    await signupPage.acceptTerms();
    await signupPage.submit();

    await expect(signupPage.confirmError).toBeVisible();
  });

  test('Valid details + terms show the success message', async ({ signupPage }) => {
    await signupPage.fillDetails(
      env.uiSignupName,
      env.uiSignupEmail,
      env.uiSignupPassword,
      env.uiSignupPassword
    );

    await signupPage.acceptTerms();
    await signupPage.submit();

    await expect(signupPage.successMessage).toBeVisible();
  });
});