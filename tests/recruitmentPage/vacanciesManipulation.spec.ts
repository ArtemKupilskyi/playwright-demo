import { test } from "@playwright/test";
import { LoginPage } from "../../page-object-model/pages/OrangeHRM/LoginPage";
import { SidePanelPage } from "../../page-object-model/pages/OrangeHRM/SidePanelPage";
import { RecruitmentPage } from "../../page-object-model/pages/OrangeHRM/RecruitmentPage";
import { CandidateData, EmployeeData } from "../../types/person";
import { faker } from "@faker-js/faker";
import { PIMPage } from "../../page-object-model/pages/OrangeHRM/PIMPage";
import { JobsPage } from "../../page-object-model/pages/OrangeHRM/jobsPage";

let employeeData: EmployeeData;
let candidateData: CandidateData;

test.beforeEach(async ({ page }) => {
    test.slow();
    employeeData = {
        firstName: faker.person.firstName(),
        middleName: faker.person.middleName(),
        lastName: faker.person.lastName(),
        id: `IDt-${faker.number.int({ min: 100, max: 1000 })}`
    };
    candidateData = {
        firstName: faker.person.firstName(),
        middleName: faker.person.middleName(),
        lastName: faker.person.lastName(),
        email: faker.internet.exampleEmail(),
        contactNumber: faker.string.numeric(9),
        notes: faker.person.bio(),
    };

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.signIn();

    const sidePanelPage = new SidePanelPage(page);
    await sidePanelPage.assertDashboardActive();
    await sidePanelPage.goToRecruitment();
    await sidePanelPage.assertRecruitmentActive();

    const pimPage = new PIMPage(page);
    await pimPage.addEmployeeApi(employeeData);
})

test.afterEach(async ({ page }) => {
    const pimPage = new PIMPage(page);
    await pimPage.deleteEmployeeByIdApi(employeeData);
})

test('Add new Vacancy and apply for it', async ({ page }) => {
    let vacancyName = 'Test Vacancy Automation';
    const recruitmentPage = new RecruitmentPage(page);
    await recruitmentPage.selectVacanciesOption();
    await recruitmentPage.addVacancy(vacancyName, employeeData);
    await recruitmentPage.selectVacanciesOption();
    await recruitmentPage.verifyVacancyExistInList(vacancyName);

    const jobsPage = new JobsPage(page);
    await jobsPage.goto();
    await jobsPage.verifyVacancyCard(vacancyName);

    await jobsPage.applyForVacancy(vacancyName, candidateData);
    await jobsPage.verifySuccessMessageAppear();

    await recruitmentPage.goto();
    await recruitmentPage.verifyCandidateAssignedToProperVacancy(vacancyName, candidateData);

    await recruitmentPage.deleteCandidate(candidateData);
    await recruitmentPage.selectVacanciesOption();
    await recruitmentPage.deleteVacancy(vacancyName);
})