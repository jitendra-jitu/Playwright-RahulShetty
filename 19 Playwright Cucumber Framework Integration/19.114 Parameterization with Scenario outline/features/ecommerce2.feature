Feature: Ecommerce Validations

    @Regression
    Scenario Outline: Placing the order
        Given a login to Ecommerce application with "gudelajitendra987@gmail.com" & "Learning@830$3mK2"
        Then VERIFY error messgae is displayed or not 
    
    Examples:
        | userName                     | password           | 
        | gudelajitendra987@gmail.com  | Learning@830$3mK2  | 
        | xxxxxxxxxxxxx                | Learning@830$3mK2  |


      


