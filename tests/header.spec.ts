import { test, expect } from '@playwright/test';
import defineConfig from '../playwright.config';
import { LocatorPage } from '../test-data/locators.page'; 

test.beforeEach(async({page}) => {
  await page.goto('/');
})


test('Header is loaded', async ({ page }) => {
  const locator = new LocatorPage(page);
  try{
    await expect(page).toHaveTitle('app');
    await expect(locator.header).toBeVisible();
  }
  catch(error){
    throw new Error('header did not load')
  }
});

test("Monogram link is working", async ({ page }) =>{
  const locator = new LocatorPage(page);

  try{    
    await expect(locator.monoLink).toBeVisible();
    await expect(locator.monoLink).toHaveText('Monogram');
    await locator.monoLink.click();

  }catch(error){
    throw new Error('Monogram link is not working');
  }
});

test('nav menu is working', async({ page })=> {
  const locator = new LocatorPage(page);
  try{
  await expect(locator.navBarList).toBeVisible();
  await expect(locator.howItWorks).toBeVisible();
  await expect(locator.workflows).toBeVisible();
  await expect(locator.downloads).toBeVisible();
  await expect(locator.blog).toBeVisible();
  await expect(locator.support).toBeVisible();
  await expect(locator.shop).toBeVisible();
  await expect(locator.currency).toBeVisible();
  }
  catch(error){
    throw new Error('Nav list is not working');
  }
});

