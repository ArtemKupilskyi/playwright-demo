import { expect, Locator, Page } from "@playwright/test";
import { CandidateData, EmployeeData } from "../../../types/person";


export class RecruitmentPage {
    readonly page: Page;

    private readonly candidatesLink: Locator;
    private readonly vacanciesLink: Locator;

    private readonly addVacancyButton: Locator;

    private readonly addVacancyContainer: Locator;
    private readonly nameInput: Locator;
    private readonly jobTitleDropdown: Locator;
    private readonly descriptionInput: Locator;
    private readonly hiringManagerInput: Locator;
    private readonly numberOfPositionsInput: Locator;
    private readonly saveButton: Locator;

    private readonly yesDeleteButton: Locator;

    private readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.candidatesLink = page.getByRole('link', { name: 'Candidates' });
        this.vacanciesLink = page.getByRole('link', { name: 'Vacancies' });

        this.addVacancyButton = page.getByRole('button', { name: 'Add' });

        this.addVacancyContainer = page.locator('.orangehrm-card-container');
        this.nameInput = this.addVacancyContainer.getByRole('textbox').first();
        this.jobTitleDropdown = this.addVacancyContainer.getByText(/Select/);
        this.descriptionInput = this.addVacancyContainer.getByRole('textbox', { name: 'Type description here' });
        this.hiringManagerInput = this.addVacancyContainer.getByRole('textbox').nth(2);
        this.numberOfPositionsInput = this.addVacancyContainer.getByRole('textbox').nth(3);
        this.saveButton = this.addVacancyContainer.getByRole('button', { name: 'Save' });

        this.yesDeleteButton = page.getByRole('button', { name: 'Yes, Delete' });

        this.successMessage = page.locator('.oxd-toast-content--success');
    }

    async goto() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates');
    }

    async selectCandidatesOption() {
        await this.candidatesLink.click();
        await expect(this.page).toHaveURL(/viewCandidates/, { timeout: 10000 });
        await this.page.waitForResponse(response =>
            response.url().includes('/api/v2/recruitment/candidates') &&
            response.status() === 200 &&
            response.request().method() === 'GET'
        );
    }

    async selectVacanciesOption() {
        await this.vacanciesLink.click();
        await expect(this.page).toHaveURL(/viewJobVacancy/, { timeout: 10000 });
        await this.page.waitForResponse(response =>
            response.url().includes('/api/v2/recruitment/vacancies') &&
            response.status() === 200 &&
            response.request().method() === 'GET'
        );
    }

    async addVacancy(vacancyName: string, employeeData: EmployeeData) {
        await this.addVacancyButton.click();
        await expect(this.page).toHaveURL(/addJobVacancy/);
        await expect(this.addVacancyContainer).toBeVisible();

        const fullName = `${employeeData.firstName} ${employeeData.middleName} ${employeeData.lastName}`;

        await this.nameInput.fill(vacancyName)
        await this.descriptionInput.fill('Test Description automation')
        await this.hiringManagerInput.fill(fullName)
        await this.addVacancyContainer.getByRole('option', { name: fullName }).click();
        await this.numberOfPositionsInput.fill('2')

        await this.jobTitleDropdown.click();
        await this.addVacancyContainer.getByRole('option', { name: 'QA Engineer', exact: true }).click();

        await this.saveButton.click();

        await this.page.waitForTimeout(5000)
    }

    async verifyVacancyExistInList(vacancyName: string) {
        const row = this.page.locator('.oxd-table-row').filter({ hasText: vacancyName });

        await expect(row).toBeVisible({ timeout: 10000 });
    }

    async verifyCandidateAssignedToProperVacancy(vacancyName: string, candidateData: CandidateData) {
        const fullName = `${candidateData.firstName} ${candidateData.middleName} ${candidateData.lastName}`;

        const row = this.page.locator('.oxd-table-row').filter({ hasText: vacancyName }).filter({ hasText: fullName });

        await expect(row).toBeVisible({ timeout: 10000 });

    }

    async deleteCandidate(candidateData: CandidateData) {
        const fullName = `${candidateData.firstName} ${candidateData.middleName} ${candidateData.lastName}`;

        const row = this.page.locator('.oxd-table-row').filter({ hasText: fullName });

        await expect(row).toBeVisible();

        await row.locator('button i.bi-trash').click();

        await this.yesDeleteButton.click();

        const successDeleteText = await this.successMessage.textContent();
        expect(successDeleteText).toMatch(/Successfully Deleted/);
    }

    async deleteVacancy(vacancyName: string) {
        const row = this.page.locator('.oxd-table-row').filter({ hasText: vacancyName });

        await expect(row).toBeVisible();

        await row.locator('button i.bi-trash').click();

        await this.yesDeleteButton.click();

        const successDeleteText = await this.successMessage.textContent();
        expect(successDeleteText).toMatch(/Successfully Deleted/);
    }


}