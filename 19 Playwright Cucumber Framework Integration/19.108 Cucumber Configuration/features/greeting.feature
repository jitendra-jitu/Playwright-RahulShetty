Feature: Ecommerce Validations

    Scenario: Placing the order
        Given a login to Ecommerce application with "gudelajitendra987@gmail.com" & "Manny@037"
        When add "Zara Coat 3" to cart
        Then VERIFY "Zara Coat 3" is displayed in the cart
        When enter valid details and Place the order
        Then VERIFY the order in the ordersHistory