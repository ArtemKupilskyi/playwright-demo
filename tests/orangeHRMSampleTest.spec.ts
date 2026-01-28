import test, { expect } from "@playwright/test";
import { LoginPage } from "../page-object-model/pages/OrangeHRM/LoginPage";
import { SidePanelPage } from "../page-object-model/pages/OrangeHRM/SidePanelPage";
import { EmployeeData, PIMPage } from "../page-object-model/pages/OrangeHRM/PIMPage";
import { faker } from "@faker-js/faker";

let employeeData: EmployeeData;

test.beforeEach(async ({ page }) => {
    test.slow();
    employeeData = {
        firstName: faker.person.firstName(),
        middleName: faker.person.middleName(),
        lastName: faker.person.lastName(),
        id: `IDt-${faker.number.int({ min: 100, max: 1000 })}`
    };

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.signIn();

    const sidePanelPage = new SidePanelPage(page);
    await sidePanelPage.assertDashboardActive();
    await sidePanelPage.goToPIM();
    await sidePanelPage.assertPIMActive();
})

test('add new Employee and remove via UI', async ({ page }) => {
    const pimPage = new PIMPage(page);
    await pimPage.selectAddEmployeeOption();
    await pimPage.addEmployee(employeeData);
    await pimPage.verifyEmployeeDetails(employeeData);

    await pimPage.selectEmployeeListOption();
    await pimPage.deleteEmployeeById(employeeData);
})

test('add new Employee and remove via API', async ({ page }) => {
    const pimPage = new PIMPage(page);
    await pimPage.addEmployeeApi(employeeData);
    await pimPage.deleteEmployeeByIdApi(employeeData);
})