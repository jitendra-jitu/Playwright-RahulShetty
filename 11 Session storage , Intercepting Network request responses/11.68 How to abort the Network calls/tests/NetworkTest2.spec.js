import { test, expect, request } from "@playwright/test";


test('WebAPI-Part1', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client");

    let loginEmail = page.locator("#userEmail");
    let loginuserPassword = page.locator("#userPassword");
    let loginBtn = page.locator("#login");
    let products = page.locator(".card-body");
    let productName = "ZARA COAT 3";
    let email = "gudelajitendra987@gmail.com";

    
    await loginEmail.fill(email);
    await loginuserPassword.fill("Manny@037");
    await loginBtn.click();
    
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator("button[routerlink*='myorders']").click();

     await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6' }))


    await page.locator("button:has-text('View')").first().click();

    await page.pause();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
})


// test('@QW Security test request intercept', async ({ page }) => {
 
//     //login and reach orders page
//     await page.goto("https://rahulshettyacademy.com/client");
//     await page.locator("#userEmail").fill("anshika@gmail.com");
//     await page.locator("#userPassword").fill("Iamking@000");
//     await page.locator("[value='Login']").click();
//     await page.waitForLoadState('networkidle');
//     await page.locator(".card-body b").first().waitFor();
 
//     await page.locator("button[routerlink*='myorders']").click();
//     await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
//         route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6' }))
//     await page.locator("button:has-text('View')").first().click();

//      await page.pause();
//     await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
 
 
// })