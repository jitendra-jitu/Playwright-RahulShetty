// @ts-check
import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {
  
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  let loginEmail=page.locator("#userEmail");
  let loginuserPassword=page.locator("#userPassword");
  let loginBtn=page.locator("#login");
  let products=page.locator(".card-body");
  let productName="ZARA COAT 3";

  await loginEmail.fill("gudelajitendra987@gmail.com");
  await loginuserPassword.fill("Manny@037");
  await loginBtn.click();

  // await page.waitForLoadState('networkidle');
  await page.locator(".card-body b").first().waitFor();

  let allTitles=await page.locator(".card-body b").allTextContents();
  console.log(allTitles);
  await page.waitForTimeout(5000);

  let count=await products.count();
  console.log(products);

  for(let i=0;i<count;i++){
      if(await products.nth(i).locator("b").textContent()===productName){
          await products.nth(i).locator("text= Add To Cart").click();
          break;
      }
  }

  await page.locator("[routerlink='/dashboard/cart']").click();
  await page.locator("div li").first().waitFor();
  let bool=page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  expect(bool).toBeTruthy();
  
  await page.pause();

});






