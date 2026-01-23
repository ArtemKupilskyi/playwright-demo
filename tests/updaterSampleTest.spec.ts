import { test } from '../page-object-model/PomFixture';
import { expect } from '@playwright/test';

test.beforeEach(async ({ poweredByPage }) => {
    await poweredByPage.goto()
    await poweredByPage.closeCookies()
    await poweredByPage.checkTitle()

})

test('header tab "Why updater" links', async ({ page, headerPage }) => {
    await headerPage.goToScalingComplexCommercePage()
    await expect(page, 'Not valid Scaling Complex Commerce page url').toHaveURL('/blog/distributing-complex-commerce')

    await headerPage.goToProprietaryDistributionPage()
    await expect(page, 'Not valid Proprietary Distribution page url').toHaveURL('/blog/turn-your-customers-into-a-growth-channel')

    await headerPage.goToCustomerStoriesPage()
    await expect(page, 'Not valid Customer Stories page url').toHaveURL('/clients')

    await headerPage.goToAboutUsPage()
    await expect(page, 'Not valid About Us page url').toHaveURL('/about-us')

})

test('submitting contact sales form in iframe', async ({ poweredByPage }) => {
    await poweredByPage.submitContactSalesFormWithCredentials({
        firstName: 'Sam',
        lastName: 'Smith',
        email: 'sams@mail.com',
        company: 'google',
        comments: 'Some comments example'
    });
})

test('slick carousel next button and dots navigation', async ({ poweredByPage }) => {
    await poweredByPage.goToTheNextSlide()
    await poweredByPage.expectSlideToBeActive(1);
    await poweredByPage.expectDotToBeActive(1);

    await poweredByPage.goToSlideByDot(2)
    await poweredByPage.expectSlideToBeActive(2);
    await poweredByPage.expectDotToBeActive(2);
});

