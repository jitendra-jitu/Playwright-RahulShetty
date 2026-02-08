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


    // Option 1
    // --------
    // 1. registering  the dialog handler first
    page.on('dialog',dialog=>dialog.accept());
    // 2. Now trigger the dialog
    await page.locator("#confirmbtn").click();


    // option 2
    // --------
    // await Promise.all([
    //     page.waitForEvent('dialog').then(d => d.accept()),
    //     page.locator('#confirmbtn').click(),
    // ]);




    await page.locator("#mousehover").hover();

})