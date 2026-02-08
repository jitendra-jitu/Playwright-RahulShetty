import { checkoutPage } from "../pages_ts/checkoutPage";
import { dashBoardPage } from "../pages_ts/dashBoardPage";
import { loginPage } from "../pages_ts/loginPage";
import { orderDetailsPage } from "../pages_ts/orderDetailsPage";
import { ordersHistoryPage } from "../pages_ts/ordersHistoryPage";
import { Page } from "@playwright/test";


export default class POManager{

    loginPage: loginPage;
    dashBoardPage: dashBoardPage;
    checkoutPage: checkoutPage;
    orderDetailsPage: orderDetailsPage;
    ordersHistoryPage: ordersHistoryPage;
    page:Page;

    constructor(page:Page){
        
        this.page=page;
        this.loginPage=new loginPage(this.page);
        this.dashBoardPage=new dashBoardPage(this.page);
        this.checkoutPage=new checkoutPage(this.page);
        this.orderDetailsPage=new orderDetailsPage(this.page);
        this.ordersHistoryPage=new ordersHistoryPage(this.page);

    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashBoardPage(){
        return this.dashBoardPage;
    }

    getcheckoutPage(){
        return this.checkoutPage;
    }

    getOrderDetailsPage(){
        return this.orderDetailsPage;
    }

    getOrdersHistoryPage(){
        return this.ordersHistoryPage;
    }
    
}
