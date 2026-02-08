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
var orderId;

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


    let orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
        data: orderPayLoad,
        headers: {
            "content-type": "application/json",
            "authorization": token
        }
    })

    let orderResponseJson = await orderResponse.json();
    orderId = orderResponseJson.orders[0];

})


test.beforeEach(() => {

})


test('WebAPI-Part1', async ({ page }) => {

    page.addInitScript((value) => {
        window.localStorage.setItem("token", value);
    }, token);

    await page.goto("https://rahulshettyacademy.com/client/");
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






