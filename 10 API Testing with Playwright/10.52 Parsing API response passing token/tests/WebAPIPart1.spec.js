import { test, expect, request } from "@playwright/test";


let payLoad = {
    userEmail: "gudelajitendra987@gmail.com",
    userPassword: "Manny@037"
}

let orderPayLoad = {
    orders: [{
        country: "India",
        productOrderedId: "6964af52c941646b7a919472"
    }]
}


var token;
test.beforeAll(async () => {

    let apiContext = await request.newContext({
        ignoreHTTPSErrors: true,
    });

    let loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        { data: payLoad },
    );

    expect((loginResponse).ok()).toBeTruthy();
    let loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);

})


test.beforeEach(() => {

})


test('WebAPI-Part1', async ({ page }) => {

    // await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    // let loginEmail = page.locator("#userEmail");
    // let loginuserPassword = page.locator("#userPassword");
    // let loginBtn = page.locator("#login");

    // await loginEmail.fill(email);
    // await loginuserPassword.fill("Manny@037");
    // await loginBtn.click();

    page.addInitScript((value) => {
        window.localStorage.setItem("token", value);
    }, token);

    

    await page.goto("https://rahulshettyacademy.com/client/");

    let products = page.locator(".card-body");
    let productName = "ZARA COAT 3";
    let email = "gudelajitendra987@gmail.com";

    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    let allTitles = await page.locator(".card-body b").allTextContents();
    console.log(allTitles);
    await page.waitForTimeout(5000);

    let count = await products.count();

    for (let i = 0; i < count; i++) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

    await page.locator("[routerlink='/dashboard/cart']").click();
    await page.locator("div li").first().waitFor();
    let bool = page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text='Checkout'").click();


    // await page.locator("[placeholder='Select Country']").pressSequentially("ind");
    await page.locator("[placeholder='Select Country']").type('ind', { delay: 100 });

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    let optCount = await dropdown.locator("button").count();

    for (let i = 0; i < optCount; i++) {
        let currBtn = (await dropdown.locator("button").nth(i).textContent());
        // @ts-ignore
        if (currBtn === " India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    // await expect(page.locator('.user__name [type="text"]')).toHaveText(email); 
    await expect(page.locator('.user__name input[type="text"]')).toHaveValue(email);
    await page.locator('.field.small:has-text("CVV Code") input').fill("csv");
    await page.locator('.field:has-text("Name on Card ") input').fill("Gudela Jitendra");
    await page.locator('[name="coupon"]').fill("rahulshettyacademy");
    await page.locator("button:has-text('Apply Coupon')").click();

    await page.locator(".action__submit").click();


    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    let orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);


    await page.locator("button[routerlink*='/myorders']").click();

    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");


    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        // @ts-ignore
        if (orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }


    let orderIdDetails = await page.locator(".col-text").textContent();
    // @ts-ignore
    expect(orderId?.includes(orderIdDetails)).toBeTruthy();
    // await page.pause();

});






