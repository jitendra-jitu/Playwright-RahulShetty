Feature: Ecommerce Validations

    @Regression
    Scenario Outline: Placing the order
        Given a login to Ecommerce application with "gudelajitendra987@gmail.com" & "Learning@830$3mK2"
        Then VERIFY error messgae is displayed or not 
    
    Examples:
        | userName                     | password           | 
        | gudelajitendra987@gmail.com  | Learning@830$3mK2  | 
        | xxxxxxxxxxxxx                | Learning@830$3mK2  |


       

# # 1. Run single feature (parallel)
# npx cucumber-js features/ecommerce2.feature --parallel 2 --exit

# # 2. Run whole project (parallel)
# npx cucumber-js --parallel 4

# # 3. Run by tags
# npx cucumber-js --tags "@Validation" --parallel 4

# # 4. Run feature + tags + parallel
# npx cucumber-js features/ecommerce2.feature --tags "@Regression" --parallel 2 --exit

# # 5. JSON report (for HTML)
# npx cucumber-js --format json:reports/report.json

# # 6. (NOT SUPPORTED) HTML formatter (deprecated)
# # npx cucumber-js --format html:cucumber-report.html  ❌

# # 7. Other useful commands
# npx cucumber-js --dry-run
# npx cucumber-js --strict
# npx cucumber-js --fail-fast
# npx cucumber-js --format pretty
# npx cucumber-js --format progress

# # 8
# npx cucumber-js --retry 2

