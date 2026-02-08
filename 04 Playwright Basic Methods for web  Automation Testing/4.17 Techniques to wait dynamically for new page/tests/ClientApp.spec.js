// @ts-check
import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
});


test.only('test2', async ({ page }) => {
  
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  let loginEmail=page.locator("#userEmail");
  let loginuserPassword=page.locator("#userPassword");
  let loginBtn=page.locator("#login");

  await loginEmail.fill("gudelajitendra987@gmail.com");
  await loginuserPassword.fill("Manny@037");

  await loginBtn.click();

  // await page.waitForLoadState('networkidle');
  // 'networkidle' - DISCOURAGED consider operation to be finished when there are no network connections for at least 500 ms. Don't use this method for testing, rely on web assertions to assess readiness instead.

  await page.locator(".card-body b").first().waitFor();

  let allTitles=await page.locator(".card-body b").allTextContents();
  console.log(allTitles);


  await page.waitForTimeout(5000);


});

