import { test } from "@playwright/test";
import { LoginPage } from "../../page-object-model/pages/OrangeHRM/LoginPage";
import { SidePanelPage } from "../../page-object-model/pages/OrangeHRM/SidePanelPage";
import { PIMPage } from "../../page-object-model/pages/OrangeHRM/PIMPage";
import { faker } from "@faker-js/faker";
import { EmployeeData } from "../../types/person";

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

test('Add new Employee and remove via UI', async ({ page }) => {
    const pimPage = new PIMPage(page);
    await pimPage.selectAddEmployeeOption();
    await pimPage.addEmployee(employeeData);
    await pimPage.verifyEmployeeDetails(employeeData);

    await pimPage.selectEmployeeListOption();
    await pimPage.deleteEmployeeById(employeeData);
})

test('Add new Employee and remove via API', async ({ page }) => {
    const pimPage = new PIMPage(page);
    await pimPage.addEmployeeApi(employeeData);
    await pimPage.deleteEmployeeByIdApi(employeeData);
})

test('Add profile picture', async ({ page }) => {
    const pimPage = new PIMPage(page);
    await pimPage.addEmployeeApi(employeeData);

    await pimPage.findEmployeeById(employeeData);
    await pimPage.selectPictureEdit();
    await pimPage.uploadNewProfilePicture();

    await pimPage.deleteEmployeeByIdApi(employeeData);
})