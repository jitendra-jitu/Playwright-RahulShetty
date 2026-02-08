// @ts-check
import { test, expect } from '@playwright/test';
import {loginPage} from '../pages/loginPage';
import {dashBoardPage} from '../pages/dashBoardPage';
import {POManager} from "../pages/POManager";
import { ordersHistoryPage } from '../pages/ordersHistoryPage';

test('test1', async ({ page }) => {

    let productName = "ZARA COAT 3";
    let email = "gudelajitendra987@gmail.com";
    let password="Manny@037";

    const POManagerObj=new POManager(page);

    let loginPageObj=POManagerObj.getLoginPage();
    await loginPageObj.goto();
    await loginPageObj.validLoginDetails(email,password);


    let dashboardPageObj=POManagerObj.getDashBoardPage();
    await dashboardPageObj.searchProductAndAddToCart(productName);
    await dashboardPageObj.navigateToCartPage();


    let checkoutPage=POManagerObj.getcheckoutPage();
    await checkoutPage.checkProductName(productName);
    await checkoutPage.ClickCartCheckoutBtn();



    let keyword="ind";
    let wordToMatch=" India";

    let csv_code="csv";
    let NameOnCard="Gudela Jitendra";
    let couponCode="rahulshettyacademy";

    let orderDetailsPage=POManagerObj.getOrderDetailsPage();
    await orderDetailsPage.searchCountryAndSelect(keyword,wordToMatch);
    await orderDetailsPage.fillingOtherOrderDetails(email,csv_code,NameOnCard,couponCode);
    await orderDetailsPage.placingOrder();
    let orderId=await orderDetailsPage.extractingOrderId();





    await dashboardPageObj.navigateToOrdersPage();
 
    let ordersHistoryPageObj=POManagerObj.getOrdersHistoryPage();
    await ordersHistoryPageObj.selectOrder(orderId);
    await ordersHistoryPageObj.verifyOrderId(orderId);


   
});






