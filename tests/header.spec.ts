import { test, expect } from '@playwright/test';
import { PoweredByPage } from '../page-object-model/pages/PoweredByPage'
import { HeaderPage } from '../page-object-model/pages/HeaderPage'

let poweredByPage: PoweredByPage;

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    poweredByPage = new PoweredByPage(page);
    await poweredByPage.closeCookies();
})

test.describe('Header navigation links', () => {
    let headerPage: HeaderPage;

    test.beforeEach(async ({ page }) => {
        headerPage = new HeaderPage(page);
    })



    test('Verify Scaling complex commerce link redirects to the page', async ({ page }) => {
        await headerPage.selectWhyUpdaterItem('Scaling complex commerce');
        await expect(page, 'Not valid Scaling Complex Commerce page url').toHaveURL('/blog/distributing-complex-commerce');
    })

    test('Verify Proprietary distribution link redirects to the page', async ({ page }) => {
        await headerPage.selectWhyUpdaterItem('Proprietary distribution');
        await expect(page, 'Not valid Proprietary Distribution page url').toHaveURL('/blog/turn-your-customers-into-a-growth-channel');
    })

    test('Verify Customer stories link redirects to the page', async ({ page }) => {
        await headerPage.selectWhyUpdaterItem('Customer stories');
        await expect(page, 'Not valid Customer Stories page url').toHaveURL('/clients');
    })

    test('Verify About us link redirects to the page', async ({ page }) => {
        await headerPage.selectWhyUpdaterItem('About us');
        await expect(page, 'Not valid About Us page url').toHaveURL('/about-us');
    })

    test('Verify Security hub link redirects to the page', async ({ page }) => {
        await headerPage.selectWhyUpdaterItem('Security hub');
    })



    test('Verify Moving App link redirects to the page', async ({ page }) => {
        await headerPage.selectProductsItem('Moving App');
        await expect(page, 'Not valid Moving App page url').toHaveURL('/get-moving');
    })

    test('Verify Pro Onboarding link redirects to the page', async ({ page }) => {
        await headerPage.selectProductsItem('Pro Onboarding');
        await expect(page, 'Not valid Pro Onboarding url').toHaveURL('/solutions/multifamily');
    })

    test('Verify PoweredBy link redirects to the page', async ({ page }) => {
        await headerPage.selectProductsItem('PoweredBy');
        await expect(page, 'Not valid Powered By page url').toHaveURL('/solutions/poweredby');
    })

    test('Verify PoweredBy API link redirects to the page', async ({ page }) => {
        await headerPage.selectProductsItem('PoweredBy API');
        await expect(page, 'Not valid Powered By API page url').toHaveURL('/solutions/poweredby/serviceability-api');
    })

    test('Verify Order Desk link redirects to the page', async ({ page }) => {
        await headerPage.selectProductsItem('Order Desk');
        await expect(page, 'Not valid Order Desk page url').toHaveURL('/solutions/poweredby/order-desk');
    })

    test('Verify Marketplace link redirects to the page', async ({ page }) => {
        await headerPage.selectProductsItem('Marketplace');
        await expect(page, 'Not valid Marketplace page url').toHaveURL('/solutions/marketplace');
    })



    test('Verify Sell more products & services link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Sell more products & services');
        await expect(page, 'Not valid page url').toHaveURL('/blog/distributing-complex-commerce');
    })

    test('Verify Monetize existing relationships link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Monetize existing relationships');
        await expect(page, 'Not valid page url').toHaveURL('/blog/turn-your-customers-into-a-growth-channel');

    })

    test('Verify Streamline moving link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Streamline moving');
        await expect(page, 'Not valid page url').toHaveURL('/solutions/multifamily');
    })

    test('Verify Financial products link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Financial products');
        await expect(page, 'Not valid page url').toHaveURL('/industries/financial-products');
    })

   test('Verify Home improvement link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Home improvement');
        await expect(page, 'Not valid page url').toHaveURL('/industries/local-services');
    })

    test('Verify Home security link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Home security');
        await expect(page, 'Not valid page url').toHaveURL('/industries/home-security');
    })

    test('Verify Insurance link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Insurance');
        await expect(page, 'Not valid page url').toHaveURL('/industries/insurance');
    })

    test('Verify Moving services link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Moving services');
        await expect(page, 'Not valid page url').toHaveURL('/industries/moving-services');
    })

    test('Verify TV & internet link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('TV & internet');
        await expect(page, 'Not valid page url').toHaveURL('/industries/tv-internet');
    })

    test('Verify Utilities link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Utilities');
        await expect(page, 'Not valid page url').toHaveURL('/industries/utilities');
    })

    test('Verify Mobile plans link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Mobile plans');
        await expect(page, 'Not valid page url').toHaveURL('/industries/mobile-plans');
    })

    test('Verify Multifamily housing link redirects to the page', async ({ page }) => {
        await headerPage.selectSolutionsItem('Multifamily housing');
        await expect(page, 'Not valid page url').toHaveURL('/solutions/multifamily');
    })



    test('Verify Industry insights blog link redirects to the page', async ({ page }) => {
        await headerPage.selectResourcesItem('Industry insights blog');
        await expect(page, 'Not valid page url').toHaveURL('/blog');
    })

    test('Verify Product updates link redirects to the page', async ({ page }) => {
        await headerPage.selectResourcesItem('Product updates');
        await expect(page, 'Not valid page url').toHaveURL('/product-news');
    })

    test('Verify Events link redirects to the page', async ({ page }) => {
        await headerPage.selectResourcesItem('Events');
        await expect(page, 'Not valid page url').toHaveURL('/blog/where-to-find-updater-in-2026-our-event-lineup-so-far');
    })

    test('Verify Customer help center link redirects to the page', async ({ page }) => {
        const popupPromise = page.waitForEvent('popup');
        await headerPage.selectResourcesItem('Customer help center');
        const helpCenter = await popupPromise;
        await expect(helpCenter, 'Not valid page url').toHaveURL('https://help.updater.com/hc/en-us');
    })



    test('Verify Developers link redirects to the page', async ({ page }) => {
        await headerPage.goToDevelopersPage();
        await expect(page, 'Not valid page url').toHaveURL('/developers');
    })
})