import { expect, Locator, Page } from '@playwright/test'
import { BasePage } from '../BasePage'
import { ContactFormPage, ContactFormData } from '../forms/ContactFormPage';

export class TvInternetPage extends BasePage {
    private contactFormPage: ContactFormPage;
    private getInTouchButton: Locator;
    private formSection: Locator;

    constructor(page: Page) {
        super(page);

        this.getInTouchButton = page.getByRole('button', { name: 'Get in touch' });
        this.formSection = page.locator('#get-started iframe');

        const frame = page.frameLocator("#get-started iframe");
        this.contactFormPage = new ContactFormPage(frame);
    }

    async goto() {
        await this.page.goto('/industries/tv-internet');
    }

    async clickGetInTouch() {
        await this.getInTouchButton.click();
        await expect(this.formSection).toBeInViewport();
    }

    async fillAndSubmitContactForm(data: ContactFormData) {
        await this.contactFormPage.fillForm(data);
        await this.contactFormPage.verifyValues(data);
        await this.contactFormPage.submit();
        await this.contactFormPage.expectErrorMessage();
    }
}