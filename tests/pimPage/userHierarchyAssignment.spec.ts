import { test } from "@playwright/test";
import { LoginPage } from "../../page-object-model/pages/OrangeHRM/LoginPage";
import { SidePanelPage } from "../../page-object-model/pages/OrangeHRM/SidePanelPage";
import { PIMPage } from "../../page-object-model/pages/OrangeHRM/PIMPage";
import { faker } from "@faker-js/faker";
import { EmployeeData } from "../../types/person";

let firstEmployee: EmployeeData;
let secondEmployee: EmployeeData;


test.beforeEach(async ({ page }) => {
    test.slow();
    firstEmployee = {
        firstName: faker.person.firstName(),
        middleName: faker.person.middleName(),
        lastName: faker.person.lastName(),
        id: `IDt-${faker.number.int({ min: 100, max: 1000 })}`
    };

    secondEmployee = {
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

    const pimPage = new PIMPage(page);
    await pimPage.addEmployeeApi(firstEmployee);
    await pimPage.addEmployeeApi(secondEmployee);
})

test.afterEach(async ({ page }) => {
    const pimPage = new PIMPage(page);
    await pimPage.deleteEmployeeByIdApi(firstEmployee);
    await pimPage.deleteEmployeeByIdApi(secondEmployee);
})

test('Assign supervisor', async ({ page }) => {
    const pimPage = new PIMPage(page);

    await pimPage.selectEmployeeListOption();
    await pimPage.findEmployeeById(firstEmployee);
    await pimPage.selectReportTo();
    await pimPage.addSupervisor(secondEmployee);
    await pimPage.selectEmployeeListOption();
    await pimPage.findEmployeeById(secondEmployee);
    await pimPage.selectReportTo();
    await pimPage.verifySubordinate(firstEmployee);
})

test('Assign subordinate', async ({ page }) => {
    const pimPage = new PIMPage(page);

    await pimPage.selectEmployeeListOption();
    await pimPage.findEmployeeById(firstEmployee);
    await pimPage.selectReportTo();
    await pimPage.addSubordinate(secondEmployee);
    await pimPage.selectEmployeeListOption();
    await pimPage.findEmployeeById(secondEmployee);
    await pimPage.selectReportTo();
    await pimPage.verifySupervisor(firstEmployee);
})

