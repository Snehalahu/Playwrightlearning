import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

test.describe('Framework Setup', () => {

  test.beforeEach(async ({ envLoginPage, logger }) => {

    logger.info('Navigating to login page');

    await envLoginPage.navigate();

    logger.info('Navigation to login page completed');

  });

  test('Sign in with the credentials from your .env file',
    async ({ envLoginPage, logger }) => {

      logger.info('Starting valid login test');

      logger.info('Signing in with valid credentials');

      await envLoginPage.signIn(env.email, env.password);

      logger.info('Verifying success message');

      await expect(envLoginPage.successMessage).toBeVisible();

      logger.info('Valid login test passed');

    }
  );

  test('Wrong password shows the error (same config)',
    async ({ envLoginPage, logger }) => {

      logger.info('Starting invalid login test');

      logger.info('Signing in with invalid password');

      await envLoginPage.signIn(env.email, `${env.password}-invalid`);

      logger.info('Verifying error message');

      await expect(envLoginPage.errorMessage).toBeVisible();

      logger.info('Invalid login test passed');

    }
  );
});