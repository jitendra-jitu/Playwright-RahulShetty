import { test, expect, request } from "@playwright/test";
import { APIUtil } from "./utils/APIUtils"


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

let fakePayLoadOrders = {
    data: [],
    message: "No Orders"
}

var response;

test.beforeAll(async () => {

    let apiContext = await request.newContext({
        ignoreHTTPSErrors: true,
    });
    const apiUtils = new APIUtil(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orderPayLoad);

})


test.beforeEach(() => {

})


test('WebAPI-Part1', async ({ page }) => {

    page.addInitScript((value) => {
        window.localStorage.setItem("token", value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client/");

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            // const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill(
                {
                    // response,
                    body,

                });
            //intercepting response -APi response-> { playwright fakeresponse}->browser->render data on front end
        });

    await page.locator("button[routerlink*='myorders']").click();
    // await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")

    console.log(await page.locator(".mt-4").textContent());






});