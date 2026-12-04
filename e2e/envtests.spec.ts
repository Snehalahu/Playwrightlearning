import { test, expect } from '@playwright/test';
import { env } from "../utils/env";
import { EnvLoginPage } from '../pages/EnvLoginPage';

test.describe("first test block ", ()=>{
    test('Sign in with the credentials from your .env file', async ({ page }) => {
          const envLogin = new EnvLoginPage(page);
          await envLogin.navigate(env.baseUrl);
          await envLogin.signIn(env.email, env.password);
          await expect(envLogin.successMessage).toBeVisible();
    });
    test('Wrong password shows the error (same config)', async ({ page }) => {
          const envLogin = new EnvLoginPage(page);
          await envLogin.navigate(env.baseUrl);
          await envLogin.signIn('8mwsgdkf@thedappled.test', 'DpLb22gBt!');
          await expect(envLogin.errorMessage).toBeVisible();
    });

  
 })


  
