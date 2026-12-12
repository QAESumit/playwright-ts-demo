import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

interface FrameworkFixtures {
  loginPage: LoginPage;
}

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});

export { expect } from '@playwright/test';