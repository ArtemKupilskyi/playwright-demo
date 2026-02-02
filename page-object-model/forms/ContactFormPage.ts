import { expect, FrameLocator, Locator } from "@playwright/test";

export type ContactFormData = {
    firstName: string;
    lastName: string;
    email: string;
    company: string;
    comments?: string;
};

export class ContactFormPage {
    private readonly frame: FrameLocator;
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly email: Locator;
    private readonly company: Locator;
    private readonly comments: Locator;
    private readonly submitButton: Locator;


    constructor(frame: FrameLocator) {
        this.frame = frame;

        this.firstName = this.frame.getByRole("textbox", { name: "First Name" });
        this.lastName = this.frame.getByRole("textbox", { name: "Last Name" });
        this.email = this.frame.getByRole("textbox", { name: "Email" });
        this.company = this.frame.getByRole("textbox", { name: "Company" });
        this.comments = this.frame.getByRole("textbox", { name: "Comments" });
        this.submitButton = this.frame.getByRole("button", { name: "Submit" });;
    }

    async fillForm(data: ContactFormData) {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.company.fill(data.company);
        if (data.comments !== undefined) {
            await this.comments.fill(data.comments);
        }
    }

    async verifyValues(data: ContactFormData) {
        await expect.soft(this.firstName).toHaveValue(data.firstName);
        await expect.soft(this.lastName).toHaveValue(data.lastName);
        await expect.soft(this.email).toHaveValue(data.email);
        await expect.soft(this.company).toHaveValue(data.company);
        if (data.comments !== undefined) {
            await expect.soft(this.comments).toHaveValue(data.comments);
        }
    }

    async submit() {
        await this.submitButton.click();
    }

    async expectErrorMessage() {
        await expect(this.frame.getByText("Please correct the errors")).toBeVisible();
    }
}