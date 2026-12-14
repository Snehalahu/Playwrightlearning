import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

test.describe('Sign In', () => {

  test.beforeEach(async ({ signinPage, logger }) => {

    logger.info('Navigating to sign-in page');

    await signinPage.navigate();

    logger.info('Navigation to sign-in page completed');
  });

  test('Empty form shows both field errors', async ({ signinPage, logger }) => {

    logger.info('Starting empty sign-in form test');

    logger.info('Submitting empty sign-in form');

    await signinPage.submit();

    logger.info('Verifying email and password field errors');

    await expect(signinPage.emailError).toBeVisible();
    await expect(signinPage.passwordError).toBeVisible();

    logger.info('Both field errors verified successfully');
  });

  test('Wrong password shows the error banner', async ({ signinPage, logger }) => {

    logger.info('Starting invalid password test');

    logger.info('Entering credentials with invalid password');

    await signinPage.fillCredentials(
      env.uiLoginEmail,
      `${env.uiLoginPassword}-invalid`
    );

    logger.info('Submitting sign-in form');

    await signinPage.submit();

    logger.info('Verifying error banner');

    await expect(signinPage.errorMessage).toBeVisible();

    logger.info('Error banner verified successfully');
  });

  test('Valid credentials show the welcome message', async ({ signinPage, logger }) => {

    logger.info('Starting valid sign-in test');

    logger.info('Entering valid credentials');

    await signinPage.fillCredentials(
      env.uiLoginEmail,
      env.uiLoginPassword
    );

    logger.info('Toggling password visibility');

    await signinPage.showPassword();

    logger.info('Enabling remember me');

    await signinPage.enableRememberMe();

    logger.info('Submitting sign-in form');

    await signinPage.submit();

    logger.info('Verifying welcome message');

    await expect(signinPage.successMessage).toBeVisible();

    logger.info('Valid sign-in verified successfully');
  });
});