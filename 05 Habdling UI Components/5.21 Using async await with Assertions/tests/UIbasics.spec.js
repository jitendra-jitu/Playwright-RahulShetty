// @ts-check
import { test, expect } from '@playwright/test';

test('Login Practice1', async ({ page }) => {
  
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  console.log(await page.title());

  let userName=page.locator("#username");
  let signIn=page.locator("#signInBtn");
  let cardTitles=page.locator(".card-body a");

  await userName.type("Jitendra");
  await page.locator("[type='password']").type("learning");
  await signIn.click();

  console.log(await page.locator("[style*='block']").textContent());
  expect(page.locator("[style*='block']")).toContainText('Incorrect');

  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await signIn.click();

   // await page.waitForLoadState('networkidle');
  // 'networkidle' - DISCOURAGED consider operation to be finished when there are no network connections for at least 500 ms. Don't use this method for testing, rely on web assertions to assess readiness instead.

  await cardTitles.first().waitFor();

  // console.log(await cardTitles.first().textContent());
  // console.log(await cardTitles.nth(1).textContent());
  console.log(await cardTitles.allTextContents());

});




test.only('Login Practice2', async ({ page }) => {
  
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    let userName=page.locator("#username");
    let signIn=page.locator("#signInBtn");
    let documentLink=page.locator("[href*='documents-request']");

    const userTypeDropDown=page.locator("select.form-control");
    await userTypeDropDown.selectOption("consult");

    await page.locator("input[value='user']").click();
    console.log(await page.locator("input[value='user']").isChecked());
    await expect(page.locator("input[value='user']")).toBeChecked();

    await page.locator("#okayBtn").click();
    await page.locator("#terms").check();
    await expect(page.locator("#terms")).toBeChecked();

    await page.locator("#terms").uncheck();
    // expect(await page.locator("#terms").isChecked()).toBeFalsy();
    expect(page.locator("#terms")).not.toBeChecked();

    expect(documentLink).toHaveAttribute("class","blinkingText");
    
    await page.pause();


});


