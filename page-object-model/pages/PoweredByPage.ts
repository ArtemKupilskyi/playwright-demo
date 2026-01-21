import { expect, FrameLocator, Locator, Page } from "@playwright/test"
import { BasePage } from "../BasePage"

export type ContactSalesFormData = {
    firstName: string;
    lastName: string;
    email: string;
    company: string;
    comments: string;
};

export class PoweredByPage extends BasePage {

    private readonly poweredByPageTitle: Locator
    private readonly slickSlider: Locator
    private readonly slickSliderNextButton: Locator
    private readonly slickSliderPrevButton: Locator
    private readonly slickSliderDots: Locator
    private readonly contactSalesFrame: FrameLocator

    constructor(page: Page) {
        super(page);

        this.poweredByPageTitle = page.locator('#h-poweredby');

        this.slickSlider = page.locator('[id^="slickSlider"]');
        this.slickSliderNextButton = this.slickSlider.locator('.slick-next');
        this.slickSliderPrevButton = this.slickSlider.locator('.slick-prev');
        this.slickSliderDots = this.slickSlider.locator('.slick-dots li');

        this.contactSalesFrame = page.frameLocator('#get-started iframe');
    }

    async goto() {
        await this.page.goto('/solutions/poweredby/');
    }

    async checkTitle() {
        await expect(this.poweredByPageTitle).toHaveText('PoweredBy');
    }

    async submitContactSalesFormWithCredentials(data: ContactSalesFormData) {
        const frame = this.contactSalesFrame;
        const firstName = frame.getByRole('textbox', { name: 'First Name' });
        const lastName = frame.getByRole('textbox', { name: 'Last Name' });
        const email = frame.getByRole('textbox', { name: 'Email' });
        const company = frame.getByRole('textbox', { name: 'Company' });
        const comments = frame.getByRole('textbox', { name: 'Comments' });

        await firstName.fill(data.firstName);
        await lastName.fill(data.lastName);
        await email.fill(data.email);
        await company.fill(data.company);
        await comments.fill(data.comments);

        await expect.soft(firstName).toHaveValue(data.firstName);
        await expect.soft(lastName).toHaveValue(data.lastName);
        await expect.soft(email).toHaveValue(data.email);
        await expect.soft(company).toHaveValue(data.company);
        await expect.soft(comments).toHaveValue(data.comments);

        await frame.getByRole('button').click()

        await expect(frame.getByText('Please correct the errors')).toBeVisible()
    }

    async goToTheNextSlide() {
        await this.slickSliderNextButton.click();
    }

    async goToThePreviousSlide() {
        await this.slickSliderPrevButton.click();
    }

    async goToSlideByDot(index: number) {
        await this.slickSliderDots.nth(index).click();
    }

    async expectSlideToBeActive(index: number) {
        const slide = this.slickSlider.locator(`.slick-slide[data-slick-index="${index}"]`);

        await expect(slide).toContainClass('slick-active');
        await expect(slide).toHaveCSS('opacity', '1');
    }

    async expectDotToBeActive(index: number) {
        await expect(this.slickSliderDots.nth(index)).toContainClass('slick-active');
    }
}