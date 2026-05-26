@Feature4

Feature: To do facebook login credentials

Scenario Outline: To pass valid and invalid datas in username and password

Given To open firefox browser window

When To launch the website url

And To enter valid "<usernameDatas>" on email textbox

And To enter valid "<passwordDatas>" on password textbox

And To enter the  button

Then To close the faceboook application


Examples: 
|    usernameDatas  | passwordDatas|
| facebook@gmail.com|  janedoe@12  |
| rn1502@gmail.com  |  johndoe@19  |
| narthanapugal@gmail.com|lisa@1208|
| narthanaragu@gmail.com| ragu@1502|


Scenario: To pass single data in username and password

Given To open chrome browser window

When To launch the url

And To enter valid value on email textbox

And To enter valid value on password textbox

And To use the login button for click
