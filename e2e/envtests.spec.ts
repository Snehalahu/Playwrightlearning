
import { test, expect } from '@playwright/test';
import { env } from '../utils/env';
import { EnvLoginPage } from '../pages/EnvLoginPage';

test.describe('Framework Setup', () => {
  let login: EnvLoginPage;

  test.beforeEach(async ({ page }) => {
    login = new EnvLoginPage(page);
    await login.navigate();
  });

  test('Sign in with the credentials from your .env file', async () => {
    await login.signIn(env.email, env.password);

    await expect(login.successMessage).toBeVisible();
  });

  test('Wrong password shows the error (same config)', async () => {
    await login.signIn(env.email, `${env.password}-invalid`);

    await expect(login.errorMessage).toBeVisible();
  });
});


  
