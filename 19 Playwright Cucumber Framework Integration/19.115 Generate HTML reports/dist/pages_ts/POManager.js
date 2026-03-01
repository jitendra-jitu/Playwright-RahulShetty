"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.POManager = void 0;
const checkoutPage_1 = require("./checkoutPage");
const dashBoardPage_1 = require("./dashBoardPage");
const loginPage_1 = require("./loginPage");
const orderDetailsPage_1 = require("./orderDetailsPage");
const ordersHistoryPage_1 = require("./ordersHistoryPage");
class POManager {
    constructor(page) {
        this.page = page;
        this.loginPage = new loginPage_1.loginPage(this.page);
        this.dashBoardPage = new dashBoardPage_1.dashBoardPage(this.page);
        this.checkoutPage = new checkoutPage_1.checkoutPage(this.page);
        this.orderDetailsPage = new orderDetailsPage_1.orderDetailsPage(this.page);
        this.ordersHistoryPage = new ordersHistoryPage_1.ordersHistoryPage(this.page);
    }
    getLoginPage() {
        return this.loginPage;
    }
    getDashBoardPage() {
        return this.dashBoardPage;
    }
    getcheckoutPage() {
        return this.checkoutPage;
    }
    getOrderDetailsPage() {
        return this.orderDetailsPage;
    }
    getOrdersHistoryPage() {
        return this.ordersHistoryPage;
    }
}
exports.POManager = POManager;
