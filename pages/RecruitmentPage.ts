import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class RecruitmentPage extends BasePage {
  readonly recruitmentMenuLink: Locator;
  readonly vacanciesTabLink: Locator;
  readonly addButton: Locator;
  readonly vacancyNameInput: Locator;
  readonly jobTitleDropdown: Locator;
  readonly jobTitleOption: (title: string) => Locator;
  readonly hiringManagerInput: Locator;
  readonly hiringManagerOption: (name: string) => Locator;
  readonly descriptionInput: Locator;
  readonly numberOfPositionsInput: Locator;
  readonly activeCheckbox: Locator;
  readonly publishCheckbox: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly searchJobTitleDropdown: Locator;
  readonly searchVacancyDropdown: Locator;
  readonly searchHiringManagerInput: Locator;
  readonly searchStatusDropdown: Locator;
  readonly resetButton: Locator;
  readonly searchButton: Locator;
  readonly vacanciesTable: Locator;
  readonly vacancyRow: (vacancyName: string) => Locator;
  readonly deleteButton: (vacancyName: string) => Locator;
  readonly confirmDeleteButton: Locator;
  readonly cancelDeleteButton: Locator;
  readonly recordsFoundText: Locator;
  readonly successToast: Locator;

  constructor(page: Page) {
    super(page);
    this.recruitmentMenuLink = page.getByRole('link', { name: 'Recruitment' });
    this.vacanciesTabLink = page.getByRole('link', { name: 'Vacancies' });
    this.addButton = page.getByRole('button', { name: /Add/ });
    this.vacancyNameInput = page.getByRole('textbox').first();
    this.jobTitleDropdown = page.locator('.oxd-select-text').first();
    this.jobTitleOption = (title: string) => page.getByRole('option', { name: title });
    this.hiringManagerInput = page.getByRole('textbox', { name: 'Type for hints...' });
    this.hiringManagerOption = (name: string) => page.getByRole('option', { name: name });
    this.descriptionInput = page.getByRole('textbox', { name: 'Type description here' });
    this.numberOfPositionsInput = page.getByRole('textbox').nth(2);
    this.activeCheckbox = page.getByRole('checkbox', { name: 'Active' });
    this.publishCheckbox = page.getByRole('checkbox', { name: 'Publish in RSS Feed and Web Page' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.searchJobTitleDropdown = page.locator('.oxd-select-text').first();
    this.searchVacancyDropdown = page.locator('.oxd-select-text').nth(1);
    this.searchHiringManagerInput = page.getByRole('textbox', { name: 'Type for hints...' });
    this.searchStatusDropdown = page.locator('.oxd-select-text').nth(3);
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.vacanciesTable = page.locator('table').first();
    this.vacancyRow = (vacancyName: string) => page.locator('table').first().getByRole('row', { name: vacancyName });
    this.deleteButton = (vacancyName: string) => this.vacancyRow(vacancyName).getByRole('button', { name: '' });
    this.confirmDeleteButton = page.getByRole('button', { name: ' Yes, Delete' });
    this.cancelDeleteButton = page.getByRole('button', { name: 'No, Cancel' });
    this.recordsFoundText = page.locator('text=/Records Found/');
    this.successToast = page.locator('.oxd-toast').filter({ hasText: /Success/ });
  }

  async gotoVacancies(): Promise<void> {
    // Ensure we're on the dashboard first
    if (!this.page.url().includes('/dashboard')) {
      await this.navigateTo('/web/index.php/dashboard/index');
    }
    await this.recruitmentMenuLink.waitFor({ state: 'visible', timeout: 15000 });
    await this.recruitmentMenuLink.click();
    await this.waitForPageReady();
    // After clicking Recruitment, we land on Candidates page, need to click Vacancies tab
    await this.vacanciesTabLink.waitFor({ state: 'visible', timeout: 15000 });
    await this.vacanciesTabLink.click();
    await this.waitForPageReady();
  }

  async clickAdd(): Promise<void> {
    await this.addButton.waitFor({ state: 'visible', timeout: 15000 });
    await this.addButton.click();
    await this.waitForPageReady();
  }

  async fillVacancyForm(vacancyName: string, jobTitle: string, hiringManager: string, description?: string, numberOfPositions?: string): Promise<void> {
    await this.vacancyNameInput.fill(vacancyName);
    await this.jobTitleDropdown.click();
    await this.page.waitForTimeout(500);
    await this.jobTitleOption(jobTitle).waitFor({ state: 'visible', timeout: 15000 });
    await this.jobTitleOption(jobTitle).click();
    await this.hiringManagerInput.fill(hiringManager);
    await this.page.waitForTimeout(1000);
    // Use partial match with first name
    const firstName = hiringManager.split(' ')[0];
    const partialOption = this.page.getByRole('option').filter({ hasText: firstName }).first();
    await partialOption.waitFor({ state: 'visible', timeout: 15000 });
    await partialOption.click();
    if (description) {
      await this.descriptionInput.fill(description);
    }
    if (numberOfPositions) {
      await this.numberOfPositionsInput.fill(numberOfPositions);
    }
  }

  async saveVacancy(): Promise<void> {
    await this.saveButton.click();
    await this.waitForPageReady();
  }

  async searchVacancy(vacancyName: string): Promise<void> {
    await this.searchVacancyDropdown.click();
    await this.page.getByRole('option', { name: vacancyName }).waitFor({ state: 'visible', timeout: 15000 });
    await this.page.getByRole('option', { name: vacancyName }).click();
    await this.searchButton.click();
    await this.waitForPageReady();
  }

  async verifyVacancyExists(vacancyName: string): Promise<void> {
    await this.vacancyRow(vacancyName).waitFor({ state: 'visible', timeout: 15000 });
  }

  async deleteVacancy(vacancyName: string): Promise<void> {
    await this.deleteButton(vacancyName).waitFor({ state: 'visible', timeout: 15000 });
    await this.deleteButton(vacancyName).click();
    await this.confirmDeleteButton.waitFor({ state: 'visible', timeout: 15000 });
    await this.confirmDeleteButton.click();
    // Wait for toast to appear (manual flow shows toast appears but page doesn't reload)
    await this.page.waitForTimeout(2000);
  }

  async verifyVacancyDeleted(vacancyName: string): Promise<void> {
    await this.searchVacancy(vacancyName);
    await this.waitForPageReady();
  }
}