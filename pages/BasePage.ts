import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly loadingSpinner: Locator;
  readonly toastMessage: Locator;
  readonly userProfileDropdown: Locator;
  readonly userNameDisplay: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loadingSpinner = page.locator('.oxd-loading-spinner');
    this.toastMessage = page.locator('.oxd-toast');
    this.userProfileDropdown = page.locator('.oxd-userdropdown-tab');
    this.userNameDisplay = page.locator('.oxd-userdropdown-tab').first();
  }

  async navigateTo(path = '/'): Promise<void> {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  async waitForPageLoad(): Promise<void> {
    // Wait for loading spinner to detach
    await this.loadingSpinner.waitFor({ state: 'detached', timeout: 15000 });
  }

  async waitForPageReady(): Promise<void> {
    // Comprehensive wait: spinner + DOM ready
    await this.waitForPageLoad();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyToastMessage(expectedText: string): Promise<void> {
    await expect(this.toastMessage).toContainText(expectedText);
  }

  async getLoggedInUserName(): Promise<string> {
    await this.userProfileDropdown.waitFor({ state: 'visible', timeout: 15000 });
    const userText = await this.userNameDisplay.textContent();
    // Extract name from format like "John Doe" or "John Doe "
    return userText?.trim().replace('', '').trim() || '';
  }
}