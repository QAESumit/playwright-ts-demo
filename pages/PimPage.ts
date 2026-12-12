import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class PimPage extends BasePage {
  readonly pimMenuLink: Locator;
  readonly addEmployeeLink: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly saveButton: Locator;
  readonly personalDetailsHeader: Locator;
  readonly employeeFullNameHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.pimMenuLink = page.getByRole('link', { name: 'PIM' });
    this.addEmployeeLink = page.getByRole('link', { name: 'Add Employee' });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.middleNameInput = page.getByRole('textbox', { name: 'Middle Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    // Employee Id field is the 4th textbox on the form (after First, Middle, Last Name)
    this.employeeIdInput = page.getByRole('textbox').nth(3);
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.personalDetailsHeader = page.getByRole('heading', { name: 'Personal Details', level: 6 });
    // Employee full name header - from snapshot: heading with class "orangehrm-main-title" or "--strong"
    this.employeeFullNameHeader = page.locator('h6.oxd-text--h6.--strong, h6.orangehrm-main-title').first();
  }

  async gotoAddEmployee(): Promise<void> {
    // Ensure we're on the dashboard first
    if (!this.page.url().includes('/dashboard')) {
      await this.navigateTo('/web/index.php/dashboard/index');
    }
    await this.pimMenuLink.waitFor({ state: 'visible', timeout: 15000 });
    await this.pimMenuLink.click();
    await this.waitForPageLoad();
    await this.addEmployeeLink.waitFor({ state: 'visible', timeout: 15000 });
    await this.addEmployeeLink.click();
    await this.waitForPageLoad();
  }

  async addEmployee(firstName: string, middleName: string, lastName: string, employeeId: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.middleNameInput.fill(middleName);
    await this.lastNameInput.fill(lastName);
    await this.employeeIdInput.fill(employeeId);
    await this.saveButton.click();
    await this.waitForPageLoad();
  }

  async verifyEmployeeCreated(fullName: string): Promise<void> {
    await expect(this.toastMessage).toContainText('Successfully Saved');
    await expect(this.personalDetailsHeader).toBeVisible();
    await expect(this.employeeFullNameHeader).toContainText(fullName);
  }
}