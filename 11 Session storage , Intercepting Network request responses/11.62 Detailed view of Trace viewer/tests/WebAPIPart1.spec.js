import { test, expect, request } from "@playwright/test";
import {APIUtil} from "./utils/APIUtils"


let loginPayLoad = {
    userEmail: "gudelajitendra987@gmail.com",
    userPassword: "Manny@037"
}

let orderPayLoad = {
    orders: [{
        country: "India",
        productOrderedId: "6964af52c941646b7a919472"
    }]
}

var response;

test.beforeAll(async () => {

    let apiContext = await request.newContext({
        ignoreHTTPSErrors: true,
    });


    const apiUtils=new APIUtil(apiContext,loginPayLoad);
    response=await apiUtils.createOrder(orderPayLoad);

})


test.beforeEach(() => {

})


test('WebAPI-Part1', async ({ page }) => {

    page.addInitScript((value) => {
        window.localStorage.setItem("token", value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("button[routerlink*='/myorders']").click();

    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");


    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        // @ts-ignore
        if (response.orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }


    let orderIdDetails = await page.locator(".col-text").textContent();
    // @ts-ignore
    expect(response.orderId?.includes(orderIdDetails)).toBeTruthy();
    expect(orderId?.includes(orderIdDetails)).toBeFalsy();
    // await page.pause();

});






