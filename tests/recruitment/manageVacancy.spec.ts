import { test, expect } from '../../fixtures/testFixtures';

test.describe('Recruitment - Manage Vacancy', () => {
  test('create, verify, and delete QA Lead vacancy', async ({ recruitmentPage }) => {
    const vacancyName = 'QA Lead';
    const jobTitle = 'QA Lead';
    const hiringManager = 'John David Doe';

    await recruitmentPage.gotoVacancies();
    await recruitmentPage.clickAdd();
    await recruitmentPage.fillVacancyForm(vacancyName, jobTitle, hiringManager);
    await recruitmentPage.saveVacancy();

    await recruitmentPage.gotoVacancies();
    await recruitmentPage.searchVacancy(vacancyName);
    await recruitmentPage.verifyVacancyExists(vacancyName);
    const vacancyRow = recruitmentPage.vacancyRow(vacancyName);
    await expect(vacancyRow).toContainText(vacancyName);
    await expect(vacancyRow).toContainText(jobTitle);

    await recruitmentPage.deleteVacancy(vacancyName);
    await recruitmentPage.resetAndSearchAll();
    await expect(recruitmentPage.vacancyRow(vacancyName)).not.toBeVisible();
  });
});