import { test, expect } from '../../fixtures/testFixtures';
import credentials from '../../test-data/credentials.json';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('OrangeHRM Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.gotoLogin();
  });

  test.describe('Valid Credentials', () => {
    test('valid login redirects to dashboard and shows Dashboard heading', async ({ loginPage }) => {
      await loginPage.login(credentials.valid.username, credentials.valid.password);

      await expect(loginPage.page).toHaveURL(/\/dashboard\/index/);
      await expect(loginPage.page.getByRole('heading', { name: 'Dashboard', level: 6 })).toBeVisible();
    });
  });

  test.describe('Invalid Credentials', () => {
    test('invalid password displays Invalid credentials alert', async ({ loginPage }) => {
      await loginPage.login(credentials.invalid.username, credentials.invalid.password);

      await expect(loginPage.invalidCredentialsAlert).toContainText('Invalid credentials');
    });

    test('invalid username displays Invalid credentials alert', async ({ loginPage }) => {
      await loginPage.login('InvalidUser', credentials.valid.password);

      await expect(loginPage.invalidCredentialsAlert).toContainText('Invalid credentials');
    });

    test('both invalid username and password displays Invalid credentials alert', async ({ loginPage }) => {
      await loginPage.login('WrongUser', 'WrongPass');

      await expect(loginPage.invalidCredentialsAlert).toContainText('Invalid credentials');
    });
  });

  test.describe('Empty Fields Validation', () => {
    test('empty username and password shows Required errors for both fields', async ({ loginPage }) => {
      await loginPage.clickLogin();

      await expect(loginPage.usernameRequiredError).toBeVisible();
      await expect(loginPage.passwordRequiredError).toBeVisible();
      await expect(loginPage.usernameRequiredError).toContainText('Required');
      await expect(loginPage.passwordRequiredError).toContainText('Required');
    });

    test('empty username with valid password shows Required error for username (both fields validated)', async ({ loginPage }) => {
      await loginPage.passwordInput.fill(credentials.valid.password);
      await loginPage.clickLogin();

      await expect(loginPage.usernameRequiredError).toBeVisible();
      await expect(loginPage.usernameRequiredError).toContainText('Required');
      // OrangeHRM validates both fields on submit
      await expect(loginPage.passwordRequiredError).toBeVisible();
    });

    test('valid username with empty password shows Required error for password (both fields validated)', async ({ loginPage }) => {
      await loginPage.usernameInput.fill(credentials.valid.username);
      await loginPage.clickLogin();

      await expect(loginPage.passwordRequiredError).toBeVisible();
      await expect(loginPage.passwordRequiredError).toContainText('Required');
      // OrangeHRM validates both fields on submit
      await expect(loginPage.usernameRequiredError).toBeVisible();
    });
  });

  test.describe('Forgot Password Flow', () => {
    test('clicking Forgot your password navigates to Reset Password page', async ({ loginPage }) => {
      await loginPage.clickForgotPassword();

      await expect(loginPage.page).toHaveURL(/\/auth\/requestPasswordResetCode/);
      await expect(loginPage.page.getByRole('heading', { name: 'Reset Password', level: 6 })).toBeVisible();
      await expect(loginPage.page.getByRole('textbox', { name: 'Username' })).toBeVisible();
      await expect(loginPage.page.getByRole('button', { name: 'Cancel' })).toBeVisible();
      await expect(loginPage.page.getByRole('button', { name: 'Reset Password' })).toBeVisible();
    });

    test('Cancel button on Reset Password page returns to Login page', async ({ loginPage }) => {
      await loginPage.clickForgotPassword();
      await loginPage.page.getByRole('button', { name: 'Cancel' }).click();

      await expect(loginPage.page).toHaveURL(/\/auth\/login/);
      await expect(loginPage.page.getByRole('heading', { name: 'Login', level: 5 })).toBeVisible();
    });
  });
});