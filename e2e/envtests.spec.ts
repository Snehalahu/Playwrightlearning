import { test, expect } from '../fixture/fixtures';
import { env } from '../utils/env';

test.describe('Framework Setup', () => {

  test.beforeEach(async ({ envLoginPage }) => {
    await envLoginPage.navigate();
  });

  test('Sign in with the credentials from your .env file',
    async ({ envLoginPage }) => {
      await envLoginPage.signIn(env.email, env.password);
      await expect(envLoginPage.successMessage).toBeVisible();
    }
  );

  test('Wrong password shows the error (same config)',
    async ({ envLoginPage }) => {
      await envLoginPage.signIn(env.email, `${env.password}-invalid`);
      await expect(envLoginPage.errorMessage).toBeVisible();
    }
  );
});