import { test, expect } from '../../fixtures/testFixtures';

test.describe('Recruitment - Manage Vacancy', () => {
  test('create, verify, and delete QA Lead vacancy', async ({ recruitmentPage }) => {
    const vacancyName = 'QA Lead';
    const jobTitle = 'QA Lead';
    const hiringManager = 'John'; // Use first name that exists in dropdown
    const description = 'QA Lead position responsible for leading quality assurance efforts, defining test strategies, managing test automation, and ensuring product quality standards.';

    // Navigate to Vacancies (Dashboard -> Recruitment -> Vacancies tab)
    await recruitmentPage.gotoVacancies();

    // Click Add button
    await recruitmentPage.clickAdd();

    // Fill vacancy form
    await recruitmentPage.fillVacancyForm(vacancyName, jobTitle, hiringManager, description);

    // Save vacancy (stays on addJobVacancy page with ID)
    await recruitmentPage.saveVacancy();

    // Navigate back to Vacancies list to verify (manual flow: go to viewJobVacancy)
    await recruitmentPage.gotoVacancies();

    // Verify vacancy was created - search for it
    await recruitmentPage.searchVacancy(vacancyName);

    // Verify vacancy exists in the table
    await recruitmentPage.verifyVacancyExists(vacancyName);

    // Verify the vacancy details in the row
    const vacancyRow = recruitmentPage.vacancyRow(vacancyName);
    await expect(vacancyRow).toContainText(vacancyName);
    await expect(vacancyRow).toContainText(jobTitle);

    // Delete the vacancy
    await recruitmentPage.deleteVacancy(vacancyName);

    // Verify vacancy is deleted - search again
    await recruitmentPage.searchVacancy(vacancyName);

    // Verify vacancy no longer exists
    await expect(recruitmentPage.vacancyRow(vacancyName)).not.toBeVisible();
  });
});