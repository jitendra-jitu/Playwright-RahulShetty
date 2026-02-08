import { When, Then, Given } from "@cucumber/cucumber";
import { POManager } from "../pages_ts/POManager";
import { test, expect, playwright } from '@playwright/test';


const POManagerObj = new POManager(page);

Given('a login to Ecommerce application with {string} & {string}', async function (string, string2) {

    const browser = await playwright.chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    let email = testData.email;
    let password = testData.password;

    let loginPageObj = POManagerObj.getLoginPage();
    await loginPageObj.goto();
    await loginPageObj.validLoginDetails(email, password);

});


When('add {string} to cart', async function (string) {

    let productName = testData.productName;
    let dashboardPageObj = POManagerObj.getDashBoardPage();
    await dashboardPageObj.searchProductAndAddToCart(productName);
    await dashboardPageObj.navigateToCartPage();

});


Then('VERIFY {string} is displayed in the cart', async function (string) {

    let checkoutPage = POManagerObj.getcheckoutPage();
    await checkoutPage.checkProductName(productName);
    await checkoutPage.ClickCartCheckoutBtn();

});



When('enter valid details and Place the order', async function () {

    let keyword = "ind";
    let wordToMatch = " India";

    let csv_code = "csv";
    let NameOnCard = "Gudela Jitendra";
    let couponCode = "rahulshettyacademy";

    let orderDetailsPage = POManagerObj.getOrderDetailsPage();
    await orderDetailsPage.searchCountryAndSelect(keyword, wordToMatch);
    await orderDetailsPage.fillingOtherOrderDetails(email, csv_code, NameOnCard, couponCode);
    await orderDetailsPage.placingOrder();
    let orderId = await orderDetailsPage.extractingOrderId();

    await dashboardPageObj.navigateToOrdersPage();
    
});



Then('VERIFY the order in the ordersHistory', async function () {

    let ordersHistoryPageObj = POManagerObj.getOrdersHistoryPage();
    await ordersHistoryPageObj.selectOrder(orderId);
    await ordersHistoryPageObj.verifyOrderId(orderId);

});