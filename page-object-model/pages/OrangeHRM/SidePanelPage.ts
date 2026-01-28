import { expect, Locator, Page } from '@playwright/test'

export class SidePanelPage {
    readonly page: Page;
    private readonly dashboardLink: Locator;
    private readonly pimLink: Locator;

    constructor(page: Page) {
        this.page = page;

        this.dashboardLink = page.getByRole('link', { name: 'Dashboard' });
        this.pimLink = page.getByRole('link', { name: 'PIM' });
    }

    async assertDashboardActive() {
        await expect(this.dashboardLink).toHaveClass(/active/, { timeout: 10000 });
        await expect(this.dashboardLink).toHaveCSS('background-color', 'rgb(255, 123, 29)');
    }

    async assertPIMActive() {
        await expect(this.pimLink).toHaveClass(/active/, { timeout: 10000 });
        await expect(this.pimLink).toHaveCSS('background-color', 'rgb(255, 123, 29)');
    }

    async goToPIM() {
        await this.pimLink.click();
    }
}