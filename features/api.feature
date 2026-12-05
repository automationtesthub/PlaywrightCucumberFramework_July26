

Feature: Reqres API Testing


Scenario: API_TC01_List_all_users
Given endpoint
When user perform GET operation
Then user can validate status code
And validate email


Scenario Outline: API_TC02_List_all_users
Given endpoint "<path>"
When user perform GET operation
Then user can validate status code as "<statuscode>"
And validate email is "<email>"
Examples:
|path              | statuscode | email                 |
|/api/users?page=1 | 200        |george.bluth@reqres.in |
|/api/users?page=2 | 200        |michael.lawson@reqres.in |


Scenario: API_TC03_List_single_user
Given endpoint
When user perform GET operation
Then user can validate status code
And validate email is for single user 


Scenario: API_TC04_delete_user
Given endpoint
When user perform DELETE operation
Then user can validate status code


Scenario: API_TC05_create_user
Given endpoint
When user perform POST operation
Then user can validate status code
And validate name and job


@api
Scenario: API_TC06_update_user
Given endpoint
When user perform PUT operation
Then user can validate status code
And validate name and job

@api
Scenario: API_TC07_partial_update_user
Given endpoint
When user perform PATCH operation
Then user can validate status code
And validate job

@api2
Scenario: API_TC08_mock_user_response
Given endpoint "/api/users/2"
When user perform mocked GET operation
Then user can validate status code as "200"
And validate mocked email is "mock.user@reqres.in"
