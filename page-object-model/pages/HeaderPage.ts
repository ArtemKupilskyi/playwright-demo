import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage"

export class HeaderPage extends BasePage {
    private readonly headerTabs: Locator;
    private readonly whyUpdaterTabButton: Locator;
    private readonly productsTabButton: Locator;
    private readonly solutionsTabButton: Locator;
    private readonly resourcesTabButton: Locator;
    private readonly developersTabButton: Locator;

    private readonly whyUpdaterSubMenu: Locator;
    private readonly productsSubMenu: Locator;
    private readonly solutionsSubMenu: Locator;
    private readonly resourcesSubMenu: Locator;


    constructor(page: Page) {
        super(page)
        this.headerTabs = page.locator('#primaryNav');

        this.whyUpdaterTabButton = this.headerTabs.getByRole('button', { name: 'Why Updater' });
        this.whyUpdaterSubMenu = this.page.locator('#mega-menu-item-127002');

        this.productsTabButton = this.headerTabs.getByRole('button', { name: 'Products' });
        this.productsSubMenu = this.page.locator('#mega-menu-item-127000');

        this.solutionsTabButton = this.headerTabs.getByRole('button', { name: 'Solutions' });
        this.solutionsSubMenu = this.page.locator('#mega-menu-item-127001');

        this.resourcesTabButton = this.headerTabs.getByRole('button', { name: 'Resources' });
        this.resourcesSubMenu = this.page.locator('#mega-menu-item-127003');

        this.developersTabButton = this.headerTabs.getByRole('link', { name: 'Developers' });
    }

    private async openWhyUpdaterMenu() {
        await this.whyUpdaterTabButton.click();
        await expect(this.page).toHaveURL(/#why-updater/);
        await expect(this.whyUpdaterSubMenu).toContainClass('mega-toggle-on');
    }

    async selectWhyUpdaterItem(selectedPage: string) {
        await this.openWhyUpdaterMenu();

        const link = this.whyUpdaterSubMenu.getByRole('link', { name: selectedPage })
        if (selectedPage === "Security hub") {
            const [securityHubPage] = await Promise.all([
                this.page.waitForEvent('popup'),
                link.click()
            ]);

            await securityHubPage.waitForLoadState();
            await expect(securityHubPage.locator('[data-testid="platform-title"]')).toContainText('Trust Center');
            await securityHubPage.close();
        } else {
            await link.click();
            await this.page.waitForLoadState();
        }
    }

    private async openProductsMenu() {
        await this.productsTabButton.click();
        await expect(this.page).toHaveURL(/#products/);
        await expect(this.productsSubMenu).toContainClass('mega-toggle-on');
    }

    async selectProductsItem(selectedLink: string) {
        await this.openProductsMenu();
        await this.productsSubMenu.locator('.mega-menu-title').getByText(selectedLink, { exact: true }).click();
        await this.page.waitForLoadState();
    }

    private async openSolutionsMenu() {
        await this.solutionsTabButton.click();
        await expect(this.page).toHaveURL(/#solutions/);
        await expect(this.solutionsSubMenu).toContainClass('mega-toggle-on');
    }

    async selectSolutionsItem(selectedLink: string) {
        await this.openSolutionsMenu();
        await this.solutionsSubMenu.getByRole('link', { name: selectedLink }).click();
        await this.page.waitForLoadState();
    }

    private async openResourcesMenu() {
        await this.resourcesTabButton.click();
        await expect(this.page).toHaveURL(/#resources/);
        await expect(this.resourcesSubMenu).toContainClass('mega-toggle-on');
    }

    async selectResourcesItem(selectedLink: string) {
        await this.openResourcesMenu();
        await this.resourcesSubMenu.getByRole('link', { name: selectedLink }).click();
        await this.page.waitForLoadState();
    }

    async goToDevelopersPage() {
        await this.developersTabButton.click();
    }
}