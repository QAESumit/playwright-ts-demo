import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';
import { RecruitmentPage } from '../pages/RecruitmentPage';

interface FrameworkFixtures {
  loginPage: LoginPage;
  pimPage: PimPage;
  recruitmentPage: RecruitmentPage;
}

export const test = base.extend<FrameworkFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  pimPage: async ({ page }, use) => {
    const pimPage = new PimPage(page);
    await use(pimPage);
  },
  recruitmentPage: async ({ page }, use) => {
    const recruitmentPage = new RecruitmentPage(page);
    await use(recruitmentPage);
  },
});

export { expect } from '@playwright/test';