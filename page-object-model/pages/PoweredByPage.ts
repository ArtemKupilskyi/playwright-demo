import { expect, Locator, Page } from "@playwright/test"
import { BasePage } from "../BasePage"
import { ContactFormPage, ContactFormData } from "../forms/ContactFormPage";


export class PoweredByPage extends BasePage {
    private readonly poweredByPageTitle: Locator;
    private readonly slickSlider: Locator;
    private readonly slickSliderNextButton: Locator;
    private readonly slickSliderPrevButton: Locator;
    private readonly slickSliderDots: Locator;
    private readonly contactFormPage: ContactFormPage;
    private readonly contactSalesButton: Locator;
    private readonly formSection: Locator;


    constructor(page: Page) {
        super(page);

        this.poweredByPageTitle = page.locator('#h-poweredby');

        this.slickSlider = page.locator('[id^="slickSlider"]');
        this.slickSliderNextButton = this.slickSlider.locator('.slick-next');
        this.slickSliderPrevButton = this.slickSlider.locator('.slick-prev');
        this.slickSliderDots = this.slickSlider.locator('.slick-dots li');

        this.contactSalesButton = page.getByRole('button', { name: 'Contact sales' });
        this.formSection = page.locator('#get-started iframe');

        const frame = page.frameLocator("#get-started iframe");
        this.contactFormPage = new ContactFormPage(frame);
    }

    async goto() {
        await this.page.goto('/solutions/poweredby/');
    }

    async checkTitle() {
        await expect(this.poweredByPageTitle).toHaveText('PoweredBy');
    }

    async clickContactSales() {
        await this.contactSalesButton.click();
        await expect(this.formSection).toBeInViewport();
    }

    async fillAndSubmitContactForm(data: ContactFormData) {
        await this.contactFormPage.fillForm(data);
        await this.contactFormPage.verifyValues(data);
        await this.contactFormPage.submit();
        await this.contactFormPage.expectErrorMessage();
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