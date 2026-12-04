
import { test, expect } from '@playwright/test';
import { SigninPage } from '../pages/SigninPage';

test('Valid login', async ({ page }) => {

    const signin = new SigninPage(page);

    await signin.navigate();

    await signin.email.fill('demo@thedappled.com');
    await signin.password.fill('Test@1234');

    await signin.togglePassword.click();
    await signin.rememberMe.check();

    await signin.submitButton.click();

    await expect(signin.successMessage).toBeVisible();

});

test('Invalid login', async ({ page }) => {

    const signin = new SigninPage(page);

    await signin.navigate();

    await signin.email.fill('demo@thedappled.com');
    await signin.password.fill('Test@1235');

    await signin.submitButton.click();

    await expect(signin.errorMessage).toBeVisible();

});
