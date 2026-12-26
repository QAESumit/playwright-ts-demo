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
  readonly recruitmentHeading: Locator;
  readonly vacanciesHeading: Locator;
  readonly editVacancyHeading: Locator;
  readonly vacancyRow: (vacancyName: string) => Locator;
  readonly deleteButton: (vacancyName: string) => Locator;
  readonly confirmDeleteButton: Locator;
  readonly cancelDeleteButton: Locator;
  readonly successToast: Locator;

  constructor(page: Page) {
    super(page);
    this.recruitmentMenuLink = page.getByRole('link', { name: 'Recruitment' });
    this.vacanciesTabLink = page.getByRole('link', { name: 'Vacancies' });
    this.addButton = page.getByRole('button', { name: /Add/ });
    this.vacancyNameInput = page.locator('.oxd-input-group', { hasText: 'Vacancy Name' }).getByRole('textbox');
    this.jobTitleDropdown = page.locator('.oxd-input-group', { hasText: 'Job Title' }).locator('.oxd-select-text');
    this.jobTitleOption = (title: string) => page.getByRole('option', { name: title });
    this.hiringManagerInput = page.getByRole('textbox', { name: 'Type for hints...' });
    this.hiringManagerOption = (name: string) => page.getByRole('option', { name, exact: true });
    this.descriptionInput = page.getByRole('textbox', { name: 'Type description here' });
    this.numberOfPositionsInput = page.locator('.oxd-input-group', { hasText: 'Number of Positions' }).getByRole('textbox');
    this.activeCheckbox = page.getByRole('checkbox', { name: 'Active' });
    this.publishCheckbox = page.getByRole('checkbox', { name: 'Publish in RSS Feed and Web Page' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.searchJobTitleDropdown = page.locator('.oxd-input-group', { hasText: 'Job Title' }).locator('.oxd-select-text');
    this.searchVacancyDropdown = page.locator('.oxd-input-group', { hasText: 'Vacancy' }).locator('.oxd-select-text');
    this.searchHiringManagerInput = page.locator('.oxd-input-group', { hasText: 'Hiring Manager' }).locator('input');
    this.searchStatusDropdown = page.locator('.oxd-input-group', { hasText: 'Status' }).locator('.oxd-select-text');
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.vacanciesTable = page.getByRole('table');
    this.recruitmentHeading = page.getByRole('heading', { name: 'Recruitment', level: 6 });
    this.vacanciesHeading = page.getByRole('heading', { name: 'Vacancies', level: 5 });
    this.editVacancyHeading = page.getByRole('heading', { name: 'Edit Vacancy', level: 6 });
    this.vacancyRow = (vacancyName: string) => page.getByRole('row', { name: new RegExp(vacancyName) });
    this.deleteButton = (vacancyName: string) => this.vacancyRow(vacancyName).getByRole('button', { name: '' }).first();
    this.confirmDeleteButton = page.getByRole('button', { name: ' Yes, Delete' });
    this.cancelDeleteButton = page.getByRole('button', { name: 'No, Cancel' });
    this.successToast = page.locator('.oxd-toast').filter({ hasText: /Success/ });
  }

  async gotoVacancies(): Promise<void> {
    if (!this.page.url().includes('/dashboard')) {
      await this.navigateTo('/web/index.php/dashboard/index');
    }

    await this.recruitmentMenuLink.waitFor({ state: 'visible' });
    await this.recruitmentMenuLink.click();
    await this.recruitmentHeading.waitFor({ state: 'visible' });
    await this.waitForPageLoad();

    await this.vacanciesTabLink.waitFor({ state: 'visible' });
    await this.vacanciesTabLink.click();
    await this.vacanciesHeading.waitFor({ state: 'visible' });
    await this.waitForPageLoad();
  }

  async clickAdd(): Promise<void> {
    await this.addButton.waitFor({ state: 'visible' });
    await this.addButton.click();
    await this.waitForPageLoad();
  }

  async fillVacancyForm(
    vacancyName: string,
    jobTitle: string,
    hiringManager: string,
    description?: string,
    numberOfPositions?: string
  ): Promise<void> {
    await this.vacancyNameInput.fill(vacancyName);
    await this.jobTitleDropdown.click();
    await this.jobTitleOption(jobTitle).waitFor({ state: 'visible' });
    await this.jobTitleOption(jobTitle).click();

    await this.hiringManagerInput.fill(hiringManager);
    const hiringManagerOption = this.hiringManagerOption(hiringManager).first();
    await hiringManagerOption.waitFor({ state: 'visible' });
    await hiringManagerOption.click();

    if (description) {
      await this.descriptionInput.fill(description);
    }
    if (numberOfPositions) {
      await this.numberOfPositionsInput.fill(numberOfPositions);
    }
  }

  async saveVacancy(): Promise<void> {
    await this.saveButton.click();
    await this.page.waitForURL(/\/recruitment\/addJobVacancy\/\d+/, { waitUntil: 'commit' });
    await this.editVacancyHeading.waitFor({ state: 'visible' });
    await this.waitForPageLoad();
  }

  async searchVacancy(vacancyName: string): Promise<void> {
    await this.resetButton.click();
    await this.waitForPageLoad();
    await this.searchVacancyDropdown.click();
    const vacancyOption = this.page.getByRole('option', { name: vacancyName, exact: true });
    await vacancyOption.waitFor({ state: 'visible' });
    await vacancyOption.click();
    await this.searchButton.click();
    await this.waitForPageLoad();
  }

  async verifyVacancyExists(vacancyName: string): Promise<void> {
    await this.vacancyRow(vacancyName).waitFor({ state: 'visible' });
  }

  async deleteVacancy(vacancyName: string): Promise<void> {
    await this.deleteButton(vacancyName).waitFor({ state: 'visible' });
    await this.deleteButton(vacancyName).click();
    await this.confirmDeleteButton.waitFor({ state: 'visible' });
    await this.confirmDeleteButton.click();
    await this.waitForPageLoad();
  }

  async resetAndSearchAll(): Promise<void> {
    await this.resetButton.click();
    await this.waitForPageLoad();
    await this.searchButton.click();
    await this.waitForPageLoad();
  }
}