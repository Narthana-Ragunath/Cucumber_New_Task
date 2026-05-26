@FacebookLogin

Feature: To do Facebook functionalities for login

Scenario Outline: To pass positive and negative username and password

Given To use firefox browser configuration

When To launch the url for test

And To fill positive and negative "<eMailDatas>" in the textbox

And To pass positive and negative "<PassDatas>" in the textbox

Then  To click the button to complete login

Examples:
| 	   	eMailDatas		 | 	PassDatas   |
| facebook@gmail.com	 |  janedoe@12  |
| rn1502@gmail.com  	 |  johndoe@19  |
| narthanapugal@gmail.com|	lisa@1208	|
| narthanaragu@gmail.com |  ragu@1502	|


@FacebookCreate

Scenario Outline: To create valid facebook account

Given To use edge browser window

When To use facebook url to create account

And To click the button to create a account for login

And To pass values to "<firstnameDatas>" for firstname

And To pass values to "<surnameDatas>" for surname

And To pass values to "<mobileDatas>" for mobile number

And To pass values to "<PassWordDatas>" for password

Then To use submit button to finish entries

Examples:
|firstnameDatas|surnameDatas |   mobileDatas |PassWordDatas |	
|		Rithuva|	Aravindh |   9874562384	 | janedoe@12 	|	
|		Rishika|	Rama	 |	 7894563219  | johndoe@19   |			 
|	   Ragunath|	Mohan	 | 	8974523978	 |  lisa@1208	|		 
|	   Narthana|  Pugalendhi |   6987542359  |	ragu@1502 	|		 


