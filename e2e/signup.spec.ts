import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

test.describe('Sign Up', () => {

  test.beforeEach(async ({ signupPage, logger }) => {

    logger.info('Navigating to sign-up page');

    await signupPage.navigate();

    logger.info('Navigation to sign-up page completed');
  });

  test('Empty form shows all five field errors', async ({ signupPage, logger }) => {

    logger.info('Starting empty sign-up form test');

    logger.info('Submitting empty sign-up form');

    await signupPage.submit();

    logger.info('Verifying all five field errors');

    await expect(signupPage.nameError).toBeVisible();
    await expect(signupPage.emailError).toBeVisible();
    await expect(signupPage.passwordError).toBeVisible();
    await expect(signupPage.confirmError).toBeVisible();
    await expect(signupPage.termsError).toBeVisible();

    logger.info('All five field errors verified successfully');
  });

  test('Mismatched passwords show an error', async ({ signupPage, logger }) => {

    logger.info('Starting mismatched passwords test');

    logger.info('Entering registration details with mismatched passwords');

    await signupPage.fillDetails(
      env.uiSignupName,
      env.uiSignupEmail,
      env.uiSignupPassword,
      `${env.uiSignupPassword}-invalid`
    );

    logger.info('Accepting terms and conditions');

    await signupPage.acceptTerms();

    logger.info('Submitting sign-up form');

    await signupPage.submit();

    logger.info('Verifying password confirmation error');

    await expect(signupPage.confirmError).toBeVisible();

    logger.info('Password confirmation error verified successfully');
  });

  test('Valid details + terms show the success message', async ({ signupPage, logger }) => {

    logger.info('Starting valid sign-up test');

    logger.info('Entering valid registration details');

    await signupPage.fillDetails(
      env.uiSignupName,
      env.uiSignupEmail,
      env.uiSignupPassword,
      env.uiSignupPassword
    );

    logger.info('Accepting terms and conditions');

    await signupPage.acceptTerms();

    logger.info('Submitting sign-up form');

    await signupPage.submit();

    logger.info('Verifying registration success message');

    await expect(signupPage.successMessage).toBeVisible();

    logger.info('Valid sign-up verified successfully');
  });
});