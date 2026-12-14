import { test, expect } from '@playwright/test';
import  defineConfig  from '../playwright.config';
import { LocatorPage } from '../test-data/locators.page';

const config = defineConfig;

test.beforeEach(async ({ page }) => {
    
    await page.goto('/');
})


test.describe('Footer Tests', ():void => {
   
    test('Verify Footer Loads', async( { page }) => {
        const locator = new LocatorPage(page);
        try {
            await test.step('verify footer loads', async () => {
           
            await  expect(locator.mainFooter).toBeVisible();
            console.log('main footer has loaded')
        })
        }catch(error) {
            throw new Error('main footer is not loading')
        }
        

        await test.step('verify address field', async () => {
        try {
            await test.step('Verify quick links', async() => {
            await expect(locator.quickLinks).toBeVisible();
            await expect(locator.homeLink).toBeVisible();
            await expect(locator.howItWorksLink).toBeVisible();
            await expect(locator.shopLink).toBeVisible();
            await expect(locator.downloadLink).toBeVisible();
            console.log('Quick Links have loaded');
        });
        }catch(error){
            throw new Error('Quick Links are not loading')
        };
        
        
            await test.step('verify help list', async() => {
        try{
            
            await expect(locator.helpList).toBeVisible();
            await expect(locator.FAQ).toBeVisible();
            await expect(locator.supportCent).toBeVisible();
            await expect(locator.shipNSales).toBeVisible();
            console.log('Help list has loaded')
        }
    catch(error){
            throw new Error('Help list did not load');
        };});
        
            

        await test.step('verify info list', async() => {
            try{
                await expect(locator.infoContainer).toBeVisible();
            await expect(locator.aboutUs).toBeVisible();
            await expect(locator.workWus).toBeVisible();
            await expect(locator.privacy).toBeVisible();
            await expect(locator.termsOfUse).toBeVisible();
            await expect(locator.termsOfSale).toBeVisible();
            await expect(locator.pressKit).toBeVisible();
            console.log('Info list has loaded');
            }catch(error){
                throw new Error('Info list has not loaded');
            }
        });

        await test.step('verify subscribe section', async() => {
            try{
            await expect(locator.subscribeFooter).toBeVisible();
            await expect(locator.subscribeTitle).toBeVisible();
            await expect(locator.subscribeMsg).toBeVisible();
            await expect(locator.subscribeEmailField).toBeVisible();
            await expect(locator.subscribeEmailBtn).toBeVisible();
            await expect(locator.camIcon).toBeVisible();
            await expect(locator.twitIcon).toBeVisible();
            await expect(locator.fbIcon).toBeVisible();
            await expect(locator.ytIcon).toBeVisible();
            await expect(locator.copyright).toBeVisible();

            console.log('Subscribe section has loaded');
            }catch(error){
                throw new Error('Subscribe section is not loading')
            }
            
        })
        
    });


    })
});