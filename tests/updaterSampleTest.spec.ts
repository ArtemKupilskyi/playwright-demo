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

test.describe('Header tabs', () => {
    let headerPage: HeaderPage;

    test.beforeEach(async ({ page }) => {
        headerPage = new HeaderPage(page);
    })

    test('Header tab "Why updater" links', async ({ page }) => {
        await headerPage.selectWhyUpdaterItem('Scaling complex commerce');
        await expect(page, 'Not valid Scaling Complex Commerce page url').toHaveURL('/blog/distributing-complex-commerce');

        await headerPage.selectWhyUpdaterItem('Proprietary distribution');
        await expect(page, 'Not valid Proprietary Distribution page url').toHaveURL('/blog/turn-your-customers-into-a-growth-channel');

        await headerPage.selectWhyUpdaterItem('Customer stories');
        await expect(page, 'Not valid Customer Stories page url').toHaveURL('/clients');

        await headerPage.selectWhyUpdaterItem('About us');
        await expect(page, 'Not valid About Us page url').toHaveURL('/about-us');

        await headerPage.selectWhyUpdaterItem('Security hub');
    })

    test('Header tab "Products" links', async ({ page }) => {
        await headerPage.selectProductsItem('Moving App');
        await expect(page, 'Not valid Moving App page url').toHaveURL('/get-moving');

        await headerPage.selectProductsItem('Pro Onboarding');
        await expect(page, 'Not valid Pro Onboarding url').toHaveURL('/solutions/multifamily');

        await headerPage.selectProductsItem('PoweredBy');
        await expect(page, 'Not valid Powered By page url').toHaveURL('/solutions/poweredby');

        await headerPage.selectProductsItem('PoweredBy API');
        await expect(page, 'Not valid Powered By API page url').toHaveURL('/solutions/poweredby/serviceability-api');

        await headerPage.selectProductsItem('Order Desk');
        await expect(page, 'Not valid Order Desk page url').toHaveURL('/solutions/poweredby/order-desk');

        await headerPage.selectProductsItem('Marketplace');
        await expect(page, 'Not valid Marketplace page url').toHaveURL('/solutions/marketplace');
    })

    test('Header tab "Solutions" links', async ({ page }) => {
        await headerPage.selectSolutionsItem('Sell more products & services');
        await expect(page, 'Not valid page url').toHaveURL('/blog/distributing-complex-commerce');

        await headerPage.selectSolutionsItem('Monetize existing relationships');
        await expect(page, 'Not valid page url').toHaveURL('/blog/turn-your-customers-into-a-growth-channel');

        await headerPage.selectSolutionsItem('Streamline moving');
        await expect(page, 'Not valid page url').toHaveURL('/solutions/multifamily');

        await headerPage.selectSolutionsItem('Financial products');
        await expect(page, 'Not valid page url').toHaveURL('/industries/financial-products');
    })

    test('Header tab "Resources" links', async ({ page }) => {
        await headerPage.selectResourcesItem('Industry insights blog');
        await expect(page, 'Not valid page url').toHaveURL('/blog');

        await headerPage.selectResourcesItem('Product updates');
        await expect(page, 'Not valid page url').toHaveURL('/product-news');

        await headerPage.selectResourcesItem('Events');
        await expect(page, 'Not valid page url').toHaveURL('/blog/where-to-find-updater-in-2026-our-event-lineup-so-far');

    })

    test('Header tab "Developers"', async ({ page }) => {
        await headerPage.goToDevelopersPage();
        await expect(page, 'Not valid page url').toHaveURL('/developers');
    })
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