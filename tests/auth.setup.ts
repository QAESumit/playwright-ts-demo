import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import credentials from '../test-data/credentials.json';
import * as fs from 'fs';
import * as path from 'path';

const authFile = '.auth/user.json';

setup('authenticate as Admin', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.gotoLogin();
  await loginPage.login(credentials.valid.username, credentials.valid.password);

  await expect(page).toHaveURL(/\/dashboard\/index/);
  await expect(page.getByRole('heading', { name: 'Dashboard', level: 6 })).toBeVisible();

  // Ensure .auth directory exists
  const authDir = path.dirname(authFile);
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
  }

  // Save storage state
  await page.context().storageState({ path: authFile });
});