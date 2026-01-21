import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage"

export class HeaderPage extends BasePage {

    private readonly whyUpdaterTabButton: Locator
    private readonly whyUpdaterMenu: Locator
    private readonly whyUpdaterTabScalingComplexCommerceLink: Locator
    private readonly whyUpdaterTabProprietaryDistributionLink: Locator
    private readonly whyUpdaterTabCustomerStoriesLink: Locator
    private readonly whyUpdaterTabAboutUsLink: Locator


    constructor(page: Page) {
        super(page)
        this.whyUpdaterTabButton = page.getByRole('button', { name: 'Why Updater' })
        this.whyUpdaterMenu = page.locator('#mega-menu-item-127002')
        this.whyUpdaterTabScalingComplexCommerceLink = page.getByRole('link', { name: 'Scaling complex commerce' })
        this.whyUpdaterTabProprietaryDistributionLink = page.getByRole('link', { name: 'Proprietary distribution' })
        this.whyUpdaterTabCustomerStoriesLink = page.getByRole('link', { name: 'Customer stories' })
        this.whyUpdaterTabAboutUsLink = page.getByRole('link', { name: 'About us' })
    }

    private async openWhyUpdaterMenu() {
        await this.whyUpdaterTabButton.click()
        await expect(this.whyUpdaterMenu).toContainClass('mega-toggle-on')
    }

    async goToScalingComplexCommercePage() {
        await this.openWhyUpdaterMenu()
        await this.whyUpdaterTabScalingComplexCommerceLink.click()
        await this.page.waitForLoadState();
    }

    async goToProprietaryDistributionPage() {
        await this.openWhyUpdaterMenu()
        await this.whyUpdaterTabProprietaryDistributionLink.click()
        await this.page.waitForLoadState();
    }

    async goToCustomerStoriesPage() {
        await this.openWhyUpdaterMenu()
        await this.whyUpdaterTabCustomerStoriesLink.click()
        await this.page.waitForLoadState();
    }

    async goToAboutUsPage() {
        await this.openWhyUpdaterMenu()
        await this.whyUpdaterTabAboutUsLink.click()
        await this.page.waitForLoadState();
    }
}