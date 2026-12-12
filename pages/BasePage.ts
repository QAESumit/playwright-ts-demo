import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly loadingSpinner: Locator;
  readonly toastMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loadingSpinner = page.locator('.oxd-loading-spinner');
    this.toastMessage = page.locator('.oxd-toast');
  }

  async navigateTo(path = '/'): Promise<void> {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  async waitForPageLoad(): Promise<void> {
    await this.loadingSpinner.waitFor({ state: 'detached', timeout: 15000 });
  }

  async verifyToastMessage(expectedText: string): Promise<void> {
    await expect(this.toastMessage).toContainText(expectedText);
  }
}