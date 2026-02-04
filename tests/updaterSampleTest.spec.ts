import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { PoweredByPage } from '../page-object-model/pages/PoweredByPage'
import { HeaderPage } from '../page-object-model/pages/HeaderPage'
import { GetMovingUpdatePage } from '../page-object-model/pages/GetMovingUpdatePage'
import { DevelopersPage } from '../page-object-model/pages/DevelopersPage';
import { TvInternetPage } from '../page-object-model/pages/TvInternetPage';
import { ContactFormData } from '../page-object-model/forms/ContactFormPage';


let poweredByPage: PoweredByPage;

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    poweredByPage = new PoweredByPage(page);
    await poweredByPage.closeCookies();
})

test.describe('Powered By page elements', () => {
    test('Verify slick carousel next button and dots navigation', async ({ page }) => {
        await poweredByPage.goto();
        await poweredByPage.checkTitle();
        await poweredByPage.goToTheNextSlide();
        await poweredByPage.expectSlideToBeActive(1);
        await poweredByPage.expectDotToBeActive(1);

        await poweredByPage.goToSlideByDot(2)
        await poweredByPage.expectSlideToBeActive(2);
        await poweredByPage.expectDotToBeActive(2);
    });
})

test.describe('Form submission', () => {
    let contactFormData: ContactFormData;

    test.beforeEach(async ({ page }) => {
        contactFormData = {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            email: faker.internet.email(),
            company: faker.company.name(),
            comments: faker.lorem.sentence()
        };
    })
    test('Get moving update form', async ({ page }) => {
        const getMovingUpdatePage = new GetMovingUpdatePage(page);
        await getMovingUpdatePage.goto();
        await getMovingUpdatePage.fillEmail(contactFormData.email);
        await getMovingUpdatePage.selectCurrentDateFromDatepicker();
    });

    test('Powered By contact form', async ({ page }) => {
        await poweredByPage.goto();
        await poweredByPage.checkTitle();
        await poweredByPage.clickContactSales();
        await poweredByPage.fillAndSubmitContactForm(contactFormData);
    })

    test('Developers contact form', async ({ page }) => {
        const developersPage = new DevelopersPage(page);
        await developersPage.goto();
        await developersPage.clickRequestAccess();
        await developersPage.fillAndSubmitContactForm(contactFormData);
    })

    test('Tv Internet contact form', async ({ page }) => {
        const tvInternetPage = new TvInternetPage(page);
        await tvInternetPage.goto();
        await tvInternetPage.clickGetInTouch();
        await tvInternetPage.fillAndSubmitContactForm({
            firstName: contactFormData.firstName,
            lastName: contactFormData.lastName,
            email: contactFormData.email,
            company: contactFormData.company
        });
    })
})