import { expect, Locator, Page } from '@playwright/test'

export class SidePanelPage {
    readonly page: Page;
    private readonly dashboardLink: Locator;
    private readonly pimLink: Locator;
    private readonly recruitmentLink: Locator;

    constructor(page: Page) {
        this.page = page;

        this.dashboardLink = page.getByRole('link', { name: 'Dashboard' });
        this.pimLink = page.getByRole('link', { name: 'PIM' });
        this.recruitmentLink = page.getByRole('link', { name: 'Recruitment' });
    }

    async assertDashboardActive() {
        await expect(this.page).toHaveURL(/dashboard/);
        await expect(this.dashboardLink).toHaveClass(/active/, { timeout: 10000 });
        await expect(this.dashboardLink).toHaveCSS('background-color', 'rgb(255, 123, 29)');
    }

    async assertPIMActive() {
        await expect(this.page).toHaveURL(/pim/);
        await expect(this.pimLink).toHaveClass(/active/, { timeout: 10000 });
        await expect(this.pimLink).toHaveCSS('background-color', 'rgb(255, 123, 29)');
    }

    async assertRecruitmentActive() {
        await expect(this.page).toHaveURL(/recruitment/);
        await expect(this.recruitmentLink).toHaveClass(/active/, { timeout: 10000 });
        await expect(this.recruitmentLink).toHaveCSS('background-color', 'rgb(255, 123, 29)');
    }

    async goToPIM() {
        await this.pimLink.click();
    }

    async goToRecruitment() {
        await this.recruitmentLink.click();
    }
}