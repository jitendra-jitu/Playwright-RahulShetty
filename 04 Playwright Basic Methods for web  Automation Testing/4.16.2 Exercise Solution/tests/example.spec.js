// @ts-check
import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
});


test.only('test2', async ({ page }) => {
  
  await page.goto('https://rahulshettyacademy.com/client/#/auth/register');
  
  
  let firstName=page.locator("#firstName");
  let lastName=page.locator("#lastName");
  let userEmail=page.locator("#userEmail");
  let userMobile=page.locator("#userMobile");
  let occupationSelect = page.locator('select[formcontrolname="occupation"]');
  let male = page.locator('input[value="Male"]');
  let userPassword=page.locator("#userPassword");
  let confirmPassword=page.locator("#confirmPassword");
  let checkbox = page.locator('input[type="checkbox"]');
  let register = page.locator('input[value="Register"]');
  
  await firstName.fill("Jitendra");
  await lastName.fill('Gudela');
  await userEmail.fill("gudelajitendra987@gmail.com");
  await userMobile.fill("9347233706");
  await occupationSelect.selectOption("1: Doctor");
  await userPassword.fill("Manny@037");
  await confirmPassword.fill("Manny@037");
  await male.check();
  await checkbox.check();
  
  
 
  await register.click();

   await page.waitForTimeout(5000);
  
  
  
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  let loginEmail=page.locator("#userEmail");
  let loginuserPassword=page.locator("#userPassword");
  let loginBtn=page.locator("#login");

  await loginEmail.fill("gudelajitendra987@gmail.com");
  await loginuserPassword.fill("Manny@037");

  await page.waitForTimeout(5000);
  await loginBtn.click();


  await page.waitForTimeout(5000);





});

