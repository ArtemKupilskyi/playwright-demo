import { expect, Locator, Page } from '@playwright/test'

export type EmployeeData = {
    firstName: string;
    middleName: string;
    lastName: string;
    id: string;
};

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
}