class APIUtil {

    constructor(apiContext,loginPayLoad) {
        this.apiContext = apiContext,
        this.loginPayLoad=loginPayLoad
    }

    async getToken() {

        let loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            { data: this.loginPayLoad },
        );

        expect((loginResponse).ok()).toBeTruthy();
        let loginResponseJson = await loginResponse.json();
        token = loginResponseJson.token;
        console.log(token);
        return token;

    }

    async createOrder(orderPayLoad) {

        let orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
            data: orderPayLoad,
            headers: {
                "authorization": this.getToken(),
                "content-type": "application/json",
            }
        })

        let orderResponseJson = await orderResponse.json();
        orderId = orderResponseJson.orders[0];

    }

}

export { APIUtil };   // named export

