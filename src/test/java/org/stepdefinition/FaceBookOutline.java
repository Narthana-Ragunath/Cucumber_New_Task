package org.stepdefinition;

import org.baseclass.BaseClass;
import org.openqa.selenium.WebElement;
import org.pom.FacebookPojo;

import cucumber.api.java.en.Given;
import cucumber.api.java.en.Then;
import cucumber.api.java.en.When;

public class FaceBookOutline extends BaseClass{

	@Given("To use firefox browser configuration")
	public void toUseFirefoxBrowserConfiguration() {
	    
		firefoxBrowserConfiguration();
		maximizeWindow();
		
	}

	@When("To launch the url for test")
	public void toLaunchTheUrlForTest() {
	    
		launchUrl("https://www.facebook.com/");
		getcurrentUrl();
		
	}

	@When("To fill positive and negative {string} in the textbox")
	public void toFillPositiveAndNegativeInTheTextbox(String eMail) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement email2 = f.getEmail();
		TextBox(email2, eMail);
		
	}

	@When("To pass positive and negative {string} in the textbox")
	public void toPassPositiveAndNegativeInTheTextbox(String pass) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement passWord = f.getPassWord();
		TextBox(passWord, pass);
		
	}

	@Then("To click the button to complete login")
	public void toClickTheButtonToCompleteLogin() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement loginButton = f.getLoginButton();
		clickButton(loginButton);
		
	}
	
	@Given("To use edge browser window")
	public void toUseEdgeBrowserWindow() {
	    
		edgeConfiguration();
		maximizeWindow();
	}

	@When("To use facebook url to create account")
	public void toUseFacebookUrlToCreateAccount() {
	    
		launchUrl("https://www.facebook.com/");
		getcurrentUrl();
		
	}

	@When("To click the button to create a account for login")
	public void toClickTheButtonToCreateAAccountForLogin() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement createNewAccount = f.getCreateNewAccount();
		clickButton(createNewAccount);
		
	}

	@When("To pass values to {string} for firstname")
	public void toPassValuesToForFirstname(String fName) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement firstName = f.getFirstName();
		TextBox(firstName, fName);
		
	}

	@When("To pass values to {string} for surname")
	public void toPassValuesToForSurname(String surName) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement surName2 = f.getSurName();
		TextBox(surName2, surName);
		
	}

	@When("To pass values to {string} for mobile number")
	public void toPassValuesToForMobileNumber(String mobNo) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement mobileNumber = f.getMobileNumber();
		TextBox(mobileNumber, mobNo);
		
	}

	@When("To pass values to {string} for password")
	public void toPassValuesToForPassword(String pWord) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement password = f.getPassword();
		TextBox(password, pWord);
		
	}
}
