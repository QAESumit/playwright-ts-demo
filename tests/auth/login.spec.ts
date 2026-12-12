import { test, expect } from '../../fixtures/testFixtures';
import credentials from '../../test-data/credentials.json';

test.describe('OrangeHRM Login', () => {
  test('valid login redirects to dashboard and shows Dashboard heading', async ({ loginPage }) => {
    await loginPage.gotoLogin();
    await loginPage.login(credentials.valid.username, credentials.valid.password);

    await expect(loginPage.page).toHaveURL(/\/dashboard\/index/);
    await expect(loginPage.page.getByRole('heading', { name: 'Dashboard', level: 6 })).toBeVisible();
  });

  test('invalid login displays Invalid credentials alert', async ({ loginPage }) => {
    await loginPage.gotoLogin();
    await loginPage.login(credentials.invalid.username, credentials.invalid.password);

    await expect(loginPage.invalidCredentialsAlert).toContainText('Invalid credentials');
  });
});