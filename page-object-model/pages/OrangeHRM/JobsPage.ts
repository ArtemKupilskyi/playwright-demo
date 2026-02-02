import { expect, Locator, Page } from '@playwright/test'
import { CandidateData } from '../../../types/person';

export class JobsPage {
    readonly page: Page;

    private readonly vacancyCards: Locator;
    private readonly firstNameInput: Locator;
    private readonly middleNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly contactNumberInput: Locator;
    private readonly notesInput: Locator;
    private readonly cvInput: Locator;
    private readonly submitButton: Locator;

    private readonly confirmationMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.vacancyCards = page.locator('.orangehrm-vacancy-card-header');
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.middleNameInput = page.getByRole('textbox', { name: 'Middle Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.emailInput = page.locator('input[name="email"]');
        this.contactNumberInput = page.locator('input[name="contactNumber"]');
        this.notesInput = page.locator('textarea[name="comment"]');
        this.cvInput = page.locator('input.oxd-file-input');
        this.submitButton = page.getByRole('button', { name: 'Submit' });

        this.confirmationMessage = page.locator('.orangehrm-dialog-popup')
    }

    async goto() {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitmentApply/jobs.html');
    }

    async verifyVacancyCard(vacancyName: string) {
        const vacancyCard = this.vacancyCards.filter({ hasText: vacancyName });
        await expect(vacancyCard).toBeVisible();
    }

    async applyForVacancy(vacancyName: string, candidateData: CandidateData) {
        const vacancyCard = this.vacancyCards.filter({ hasText: vacancyName });
        await vacancyCard.getByRole('button', { name: 'Apply' }).click();
        await expect(this.page).toHaveURL(/applyVacancy/);

        await this.firstNameInput.fill(candidateData.firstName);
        await this.middleNameInput.fill(candidateData.middleName);
        await this.lastNameInput.fill(candidateData.lastName);
        await this.emailInput.fill(candidateData.email);
        await this.contactNumberInput.fill(candidateData.contactNumber);
        await this.notesInput.fill(candidateData.notes);
        await this.cvInput.setInputFiles('assets/testcv.txt');

        await this.submitButton.click();
    }

    async verifySuccessMessageAppear() {
        await expect(this.confirmationMessage).toContainText('Application Received', { timeout: 10000 });
    }
}