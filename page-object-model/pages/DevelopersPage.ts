import { expect, Locator, Page } from '@playwright/test'
import { BasePage } from '../BasePage'
import { ContactFormPage, ContactFormData } from '../forms/ContactFormPage';

export class DevelopersPage extends BasePage {
    private contactFormPage: ContactFormPage;
    private requestAccessButton: Locator;
    private formSection: Locator;

    constructor(page: Page) {
        super(page);

        this.requestAccessButton = page.getByRole('button', { name: 'Request access' });
        this.formSection = page.locator('#get-started');

        const frame = page.frameLocator('#get-started iframe');
        this.contactFormPage = new ContactFormPage(frame);
    }

    async goto() {
        await this.page.goto('/developers');
    }


    async clickRequestAccess() {
        await this.requestAccessButton.first().click();
        await expect(this.formSection).toBeInViewport();
    }

    async fillAndSubmitContactForm(data: ContactFormData) {
        await this.contactFormPage.fillForm(data);
        await this.contactFormPage.verifyValues(data);
        await this.contactFormPage.submit();
        await this.contactFormPage.expectErrorMessage();
    }
}