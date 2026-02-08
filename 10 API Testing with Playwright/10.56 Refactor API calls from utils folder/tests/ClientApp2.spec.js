// @ts-check
import { test, expect } from '@playwright/test';

test('test1', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    let loginEmail = page.getByPlaceholder("email@example.com");
    let loginuserPassword = page.getByPlaceholder("enter your passsword");
    let loginBtn = page.getByRole("button",{name:"login"});
    let products = page.locator(".card-body");
    let productName = "ZARA COAT 3";
    let email = "gudelajitendra987@gmail.com";

    await loginEmail.fill(email);
    await loginuserPassword.fill("Manny@037");
    await loginBtn.click();

    await page.locator(".card-body b").first().waitFor();


    // let count = await products.count();
    // for (let i = 0; i < count; i++) {
    //     if (await products.nth(i).locator("b").textContent() === productName) {
    //         await products.nth(i).locator("text= Add To Cart").click();
    //         break;
    //     }
    // }
    await page.locator(".card-body").filter({hasText:productName}).getByRole("button",{name: " Add To Cart"}).click();


    await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();

    await page.locator("div li").first().waitFor();
    expect(page.getByText('ZARA COAT 3')).toBeVisible();
    
    await page.getByRole("button",{name:'Checkout'}).click();


    await page.getByPlaceholder("Select Country").pressSequentially("ind");

    // const dropdown=page.locator(".ta-results");
    // await dropdown.waitFor();
    // let optCount=await dropdown.locator("button").count();

    // for(let i=0;i<optCount;i++){
    //     let currBtn=(await dropdown.locator("button").nth(i).textContent());
    //     // @ts-ignore
    //     if(currBtn===" India"){
    //         await dropdown.locator("button").nth(i).click();
    //         break;
    //     }
    // }

    page.getByRole("button",{name:" India"}).nth(1).click();


    // await expect(page.locator('.user__name [type="text"]')).toHaveText(email); 
    await expect(page.locator('.user__name input[type="text"]')).toHaveValue(email);
    await page.locator('.field.small:has-text("CVV Code") input').fill("csv");
    await page.locator('.field:has-text("Name on Card ") input').fill("Gudela Jitendra");
    await page.locator('[name="coupon"]').fill("rahulshettyacademy");
    await page.locator("button:has-text('Apply Coupon')").click();

    await page.getByText("Place Order ").click();


    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
    let orderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
    // @ts-ignore
    orderId = orderId.slice(3, -3);
    console.log(orderId);


    await page.getByRole("button",{name:"  ORDERS"}).click();

    await page.locator("tbody").waitFor();

//    const rows = await page.locator("tbody tr");
 
//     for (let i = 0; i < await rows.count(); ++i) {
//         const rowOrderId = await rows.nth(i).locator("th").textContent();
//         // @ts-ignore
//         if (orderId.includes(rowOrderId)) {
//             await rows.nth(i).locator("button").first().click();
//             break;
//         }
//     }

    
   let orderIdDetails=await page.getByRole("rowheader",{name:orderId?.toString()}).textContent();
   // @ts-ignore
   orderIdDetails=orderIdDetails.slice(3, -3);

    
    // @ts-ignore
    expect(orderId?.includes(orderIdDetails)).toBeTruthy();
    // await page.pause();


});

