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
    await this.page.goto(path, { waitUntil: 'commit' });
    await this.waitForPageLoad();
  }

  async waitForPageLoad(): Promise<void> {
    const spinners = await this.loadingSpinner.all();
    await Promise.all(
      spinners.map((spinner) => spinner.waitFor({ state: 'detached' }))
    );
  }

  async verifyToastMessage(expectedText: string): Promise<void> {
    await expect(this.toastMessage).toContainText(expectedText);
  }

  async getLoggedInUserName(): Promise<string> {
    await this.userProfileDropdown.waitFor({ state: 'visible' });
    const userText = await this.userNameDisplay.textContent();
    // Extract name from format like "John Doe" or "John Doe "
    return userText?.trim().replace('', '').trim() || '';
  }
}