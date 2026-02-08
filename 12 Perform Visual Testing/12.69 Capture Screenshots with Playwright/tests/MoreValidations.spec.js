import { test, expect } from "@playwright/test"


test("More Validations", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("http://google.com/")
    // await page.goBack();
    // await page.goForward();

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    await page.locator("#show-textbox").click();


    // 1. registering  the dialog handler first
    page.on('dialog',dialog=>dialog.accept());
    // 2. Now trigger the dialog
    await page.locator("#confirmbtn").click();

    await page.locator("#mousehover").hover();


    let iframePage=page.frameLocator("#courses-iframe");
    await iframePage.locator("li a[href*='lifetime-access']:visible").click();
    let text=await iframePage.locator(".text h2").textContent();
    console.log(text.split(" ")[1]);


})


test.only("ScreenShot & Visual Comparison", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await page.screenshot({path:"screenshots/screenshot.png"});
    await expect(page.locator("#displayed-text")).toBeHidden();
   
})