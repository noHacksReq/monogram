import { test, expect } from '@playwright/test';
import  defineConfig  from '../playwright.config';
import { LocatorPage } from '../test-data/locators.page';

const config = defineConfig;

test.beforeEach(async ({ page }) => {
    
    await page.goto('/');
})


test.describe('Cookie Banner Tests', ():void => {
   
    test('Verify Cookie Banner Loads', async( { page }) => {
        const locator = new LocatorPage(page);
        await test.step('verify cookie banner loads', async () => {
            try {
            await  expect(locator.cookieBanner).toBeVisible();
            console.log('cookie banner has loaded')
            }
            catch(error) {
                throw new Error('cookie banner is not working');
            }
        });
        await test.step('verify cookie container loads and contains text content', async () => {
            try {
                await expect(locator.cookieCont).toBeVisible();
            await expect(locator.cookieCont).toContainText(
                'Cookies help us deliver our services.By using this website you agree to our use of cookies.'
            );
            console.log('cookie container loads with propoer text content');
            }catch(error){
                throw new Error('cookie container is not working')
            }
            
        });

        await test.step('veryify link and button', async() => {
            try {
                await expect(locator.cookieLearnMore).toBeVisible();
                await expect(locator.cookieConfirmBtn).toBeVisible();
                console.log('cookie banner loads with link and button');
            }catch(error) {
                throw new Error('cookie banner is not loading');
            }
        });

        await test.step('verify learn more link url', async() => {
            try {
                await expect(locator.cookieLearnMore).toHaveAttribute('href',
                'https://monogramcc.com/privacy/'
            );
                await locator.cookieLearnMore.click();
                await expect(page).toHaveURL('https://monogramcc.com/privacy/');
                console.log('cookie learn more link has correct url');
            }catch(error) {
                throw new Error('cookie learn more link has wrong url');
            }
            
        });
    });
    test('verify I Understand button closes cookie banner', async({page}) => {
            const locator = new LocatorPage(page);
            try {
                await expect(locator.cookieBanner).toBeVisible();
                await locator.cookieConfirmBtn.click();
                await expect(locator.cookieBanner).toBeHidden();
                await page.reload();
                await expect(locator.cookieBanner).toBeVisible();
                console.log('cookie I Understand button closes cookie banner');
            }catch(error) {
                throw new Error('I Understand btn is not working');
            }
    });
});