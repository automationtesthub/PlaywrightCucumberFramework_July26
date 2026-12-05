Feature: Secure Login Functionality

Background:
  Given user is on the login page

Scenario: AC02 Successful login with valid registered credentials
  When user enters valid username "dummyuser@example.com" and password "DummyPass@123"
  Then user should be navigated to home page
  And user can see the logout link
  And the user should be redirected to the dashboard

Scenario: AC03 Invalid username is rejected
  When user enters invalid username "dummy-unregistered-user" and password "DummyPass@123"
  Then user should be navigated to login page
  And an authentication error message should be displayed

Scenario: AC04 Invalid password is rejected
  When user enters valid username "dummyuser@example.com" and password "WrongPassword@123"
  Then user should be navigated to login page
  And an authentication error message should be displayed

Scenario: AC05 Mandatory field validation on empty login attempt
  When user clicks Login without entering username and password
  Then mandatory field validation messages should be displayed

Scenario: AC06 Remember Me persists login state
  When user selects Remember Me option
  And user enters valid username "dummyuser@example.com" and password "DummyPass@123"
  Then user should be navigated to home page
  And the application should keep the login state according to Remember Me policy

Scenario: AC07 Forgot Password navigation
  When user clicks Forgot Password link
  Then the user should be redirected to the password recovery page

Scenario: AC08 Show and hide password toggle
  When user enters a password and clicks the show password toggle
  Then the password should become visible
  When user enters a password and clicks the show password toggle
  Then the password should be masked again

Scenario: AC09 Account lockout after repeated failed attempts
  When user exceeds the configured failed login attempt threshold
  Then the user should see the account lockout message

Scenario: AC10 Session invalidated on logout
  Given user is on the login page
  When user enters valid username "dummyuser@example.com" and password "DummyPass@123"
  Then user should be navigated to home page
  When user logs out from the application
  Then protected pages should require re-authentication after logout

Scenario: AC11 Security validation blocks malicious payloads
  When user enters valid username "sql_injection_payload" and password "xss_script_payload"
  Then an authentication error message should be displayed

Scenario: AC01 Login page elements are displayed
  Then the login page should display username field, password field and login button
  And the login page should display remember me, forgot password and show hide password options
