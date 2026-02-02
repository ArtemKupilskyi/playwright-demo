import { expect, Locator, Page } from '@playwright/test'
import { EmployeeData } from '../../../types/person';


export class PIMPage {
    readonly page: Page;
    private readonly addEmployeeLink: Locator;
    private readonly employeeListLink: Locator;

    private readonly addEmployeeContainer: Locator;
    private readonly firstNameInput: Locator;
    private readonly middleNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly idInput: Locator;
    private readonly saveButton: Locator;

    private readonly successMessage: Locator;

    private readonly employeeFilterContainer: Locator;
    private readonly searchButton: Locator;

    private readonly yesDeleteButton: Locator;

    private readonly employeePersonalDetailsContainer: Locator;
    private readonly firstNameDetailsInput: Locator;
    private readonly middleNameDetailsInput: Locator;
    private readonly lastNameDetailsInput: Locator;
    private readonly idDetailsInput: Locator;

    private readonly employeeNavigation: Locator;
    private readonly reportToLink: Locator;
    private readonly profilePictureLink: Locator;

    private readonly employeeEditContainer: Locator;

    constructor(page: Page) {
        this.page = page;

        this.addEmployeeLink = page.getByRole('link', { name: 'Add Employee' });
        this.employeeListLink = page.getByRole('link', { name: 'Employee List' });

        this.addEmployeeContainer = page.locator('.oxd-form');
        this.firstNameInput = this.addEmployeeContainer.getByRole('textbox', { name: 'First Name' });
        this.middleNameInput = this.addEmployeeContainer.getByRole('textbox', { name: 'Middle Name' });
        this.lastNameInput = this.addEmployeeContainer.getByRole('textbox', { name: 'Last Name' });
        this.idInput = this.addEmployeeContainer.getByRole('textbox').nth(3);
        this.saveButton = this.addEmployeeContainer.getByRole('button', { name: 'Save' });

        this.successMessage = page.locator('.oxd-toast-content--success');

        this.employeeFilterContainer = page.locator('.oxd-table-filter');
        this.searchButton = this.employeeFilterContainer.getByRole('button', { name: 'Search' });

        this.yesDeleteButton = page.getByRole('button', { name: 'Yes, Delete' });

        this.employeePersonalDetailsContainer = page.locator('.orangehrm-edit-employee-content');
        this.firstNameDetailsInput = this.employeePersonalDetailsContainer.getByRole('textbox', { name: 'First Name' });
        this.middleNameDetailsInput = this.employeePersonalDetailsContainer.getByRole('textbox', { name: 'Middle Name' });
        this.lastNameDetailsInput = this.employeePersonalDetailsContainer.getByRole('textbox', { name: 'Last Name' });
        this.idDetailsInput = this.employeePersonalDetailsContainer.getByRole('textbox').nth(3);

        this.employeeNavigation = page.locator('.orangehrm-edit-employee-navigation');
        this.reportToLink = this.employeeNavigation.getByRole('link', { name: 'Report-to' });
        this.profilePictureLink = this.employeeNavigation.getByRole('img', { name: 'profile picture' });

        this.employeeEditContainer = page.locator('.orangehrm-edit-employee-content');
    }

    async selectAddEmployeeOption() {
        await this.addEmployeeLink.click();
        await this.page.waitForResponse('https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees');
    }

    async selectEmployeeListOption() {
        await this.employeeListLink.click();
        await this.page.waitForResponse('https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/admin/subunits');
    }

    async addEmployee(employeeData: EmployeeData) {
        await this.firstNameInput.fill(employeeData.firstName);
        await this.middleNameInput.fill(employeeData.middleName);
        await this.lastNameInput.fill(employeeData.lastName);
        await this.idInput.fill(employeeData.id);
        await this.saveButton.click();

        const successText = await this.successMessage.textContent()
        expect(successText).toMatch(/Successfully Saved/);
        await this.page.waitForResponse(response =>
            response.url().includes('/api/v2/pim/employees/') &&
            response.url().endsWith('/personal-details') &&
            response.request().method() === 'GET' &&
            response.status() === 200
        );
    }

    async addEmployeeApi(employeeData: EmployeeData) {
        const employeeResponse = await this.page.request.post('https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees', {
            data: {
                firstName: employeeData.firstName,
                middleName: employeeData.middleName,
                lastName: employeeData.lastName,
                empPicture: null,
                employeeId: employeeData.id
            }
        });
        expect(employeeResponse.ok()).toBeTruthy();

    }

    async verifyEmployeeDetails(employeeData: EmployeeData) {
        await expect.soft(this.firstNameDetailsInput).toHaveValue(employeeData.firstName);
        await expect.soft(this.middleNameDetailsInput).toHaveValue(employeeData.middleName);
        await expect.soft(this.lastNameDetailsInput).toHaveValue(employeeData.lastName);
        await expect.soft(this.idDetailsInput).toHaveValue(employeeData.id);
    }

    async deleteEmployeeById(employeeData: EmployeeData) {
        await this.page.getByRole('textbox').nth(2).fill(employeeData.id);
        await this.searchButton.click();
        const row = this.page.locator('.oxd-table-row').filter({ hasText: employeeData.id });

        await expect(row).toBeVisible();

        await row.locator('button i.bi-trash').click();

        await this.yesDeleteButton.click();

        const successDeleteText = await this.successMessage.textContent();
        expect(successDeleteText).toMatch(/Successfully Deleted/);
    }

    async getEmployeeByEmployeeId(employeeId: string) {
        const response = await this.page.request.get(
            'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees',
            {
                params: {
                    limit: 50,
                    offset: 0,
                    model: 'detailed',
                    employeeId,
                    includeEmployees: 'onlyCurrent',
                    sortField: 'employee.firstName',
                    sortOrder: 'ASC',
                },
            }
        );

        expect(response.ok()).toBeTruthy();

        const body = await response.json();
        return body.data?.[0];
    }

    async deleteEmployeeByIdApi(employeeData: EmployeeData) {
        const employee = await this.getEmployeeByEmployeeId(employeeData.id);
        expect(employee).toBeTruthy();
        const empNumber = employee.empNumber;

        const deleteResponse = await this.page.request.delete(
            'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees',
            {
                data: {
                    ids: [empNumber],
                },
            }
        );
        expect(deleteResponse.ok()).toBeTruthy();
        const deletedEmployee = await this.getEmployeeByEmployeeId(employeeData.id);
        expect(deletedEmployee).toBeFalsy();
    }

    async findEmployeeById(employeeData: EmployeeData) {
        await this.page.getByRole('textbox').nth(2).fill(employeeData.id);
        await this.searchButton.click();
        await this.page.waitForResponse(response =>
            response.url().includes('/api/v2/pim/employees') &&
            response.request().method() === 'GET' &&
            response.status() === 200
        );
        const row = this.page.locator('.oxd-table-row').filter({ hasText: employeeData.id });
        await expect(row).toBeVisible();

        await row.click();
        await expect(this.page).toHaveURL(/viewPersonalDetails/);
    }

    async selectReportTo() {
        await this.reportToLink.click();
        await expect(this.page).toHaveURL(/viewReportToDetails/);
    }

    private async addReportToBySection(sectionText: string, employeeData: EmployeeData) {
        const container = this.employeeEditContainer.locator('> div').filter({ hasText: sectionText });

        const fullName = `${employeeData.firstName} ${employeeData.middleName} ${employeeData.lastName}`;

        await container.getByRole('button', { name: 'Add' }).click();
        await container.getByRole('textbox').fill(fullName);
        await container.getByRole('option', { name: fullName }).click();

        await container.getByText(/Select/).click();
        await container.getByRole('option', { name: 'Direct', exact: true }).click();

        await container.getByRole('button', { name: 'Save' }).click();
        const successText = await this.successMessage.textContent()
        expect(successText).toMatch(/Successfully Saved/);
    }

    async addSupervisor(employeeData: EmployeeData) {
        await this.addReportToBySection('Assigned Supervisors', employeeData);
    }

    async addSubordinate(employeeData: EmployeeData) {
        await this.addReportToBySection('Assigned Subordinates', employeeData);
    }

    private async verifyReportToBySection(sectionText: string, employeeData: EmployeeData) {
        const container = this.employeeEditContainer.locator('> div').filter({ hasText: sectionText });
        const row = container.locator('.oxd-table-row').filter({ hasText: employeeData.firstName });
        await expect(row).toBeVisible({ timeout: 15000 });
    }

    async verifySupervisor(employeeData: EmployeeData) {
        await this.verifyReportToBySection('Assigned Supervisors', employeeData);
    }

    async verifySubordinate(employeeData: EmployeeData) {
        await this.verifyReportToBySection('Assigned Subordinates', employeeData);
    }

    async selectPictureEdit() {
        await this.profilePictureLink.click();
        await expect(this.page).toHaveURL(/viewPhotograph/);
    }

    async uploadNewProfilePicture() {
        await this.employeeEditContainer.locator('.oxd-form-row button').click();
        const imgInput = this.employeeEditContainer.locator('input.oxd-file-input');
        await imgInput.setInputFiles('assets/test.jpg')
        await this.employeeEditContainer.getByRole('button', { name: 'Save' }).click();
        const successText = await this.successMessage.textContent();
        expect(successText).toMatch(/Successfully Updated/);
        await expect(this.successMessage).toBeHidden({ timeout: 8000 });
        await this.page.waitForTimeout(10000);
        await expect(this.profilePictureLink).toHaveScreenshot();
    }
}