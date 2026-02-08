class APIUtil {

    constructor(apiContext, loginPayLoad) {
        this.apiContext = apiContext,
            this.loginPayLoad = loginPayLoad
    }

    async getToken() {

        let loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            { data: this.loginPayLoad },
        );

        let loginResponseJson = await loginResponse.json();
        let token = loginResponseJson.token;
        console.log(token);
        return token;

    }

    async createOrder(orderPayLoad) {

        let response = {};
        response.token = await this.getToken();

        let orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
            data: orderPayLoad,
            headers: {
                "authorization": response.token,
                "content-type": "application/json",
            }
        })

        let orderResponseJson = await orderResponse.json();
        let orderId = orderResponseJson.orders[0];
        response.orderId = orderId;
        return response;

    }

}

export { APIUtil };   

