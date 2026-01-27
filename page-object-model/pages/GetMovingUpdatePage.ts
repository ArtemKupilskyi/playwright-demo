import { expect, Locator, Page } from '@playwright/test'
import { BasePage } from '../BasePage'

export class GetMovingUpdatePage extends BasePage {
    private readonly needHelpMovingForm: Locator;
    private readonly formEmailInput: Locator;
    private readonly formDatepickerInput: Locator;

    constructor(page: Page) {
        super(page);

        this.needHelpMovingForm = page.locator('#gform_14');
        this.formEmailInput = this.needHelpMovingForm.getByRole('textbox', { name: 'Email' });
        this.formDatepickerInput = this.needHelpMovingForm.getByRole('textbox', { name: 'Move date' });
    }

    async goto() {
        await this.page.goto('/get-moving-update');
    }

    async fillEmail(email: string) {
        await this.formEmailInput.fill(email);
        const emailValue = await this.formEmailInput.inputValue();
        expect(emailValue).toEqual(email);
    }

    async selectCurrentDateFromDatepicker() {
        await this.formDatepickerInput.click();

        const date = new Date();
        const currentDay = date.getDate().toString();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const year = date.getFullYear();

        const dateToAssert = `${month}/${day}/${year}`;

        await this.page.locator('.ui-datepicker-calendar [data-handler="selectDay"]').getByText(currentDay, { exact: true }).click();
        await expect(this.formDatepickerInput).toHaveValue(dateToAssert);
    }
}