package org.stepdefinition;

import java.io.IOException;

import org.baseclass.BaseClass;
import org.openqa.selenium.WebElement;
import org.pom.FacebookPojo;

import cucumber.api.java.en.Given;
import cucumber.api.java.en.Then;
import cucumber.api.java.en.When;

public class LoginAndCreateAccount extends BaseClass{

	@Given("To configure Chrome browser")
	public void toConfigureChromeBrowser() {
	    
		chromeBrowserConfiguration();
		maximizeWindow();
	}

	@When("To launch the desired url")
	public void toLaunchTheDesiredUrl() {
	    
		launchUrl("https://www.facebook.com/");
		getcurrentUrl();
	}

	@When("To fill valid username in the textbox")
	public void toFillValidUsernameInTheTextbox() throws IOException {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement email = f.getEmail();
		String value1 = excelRead("C:\\Users\\Ragunath\\eclipse-workspace\\Cucumber_Task\\Excel folder\\FaceBookValues.xlsx","Sheet1",2,1);
		TextBox(email, value1);
		
	}

	@When("To fill valid password in the textbox")
	public void toFillValidPasswordInTheTextbox() throws IOException {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement passWord = f.getPassWord();
		String value2 = excelRead("C:\\Users\\Ragunath\\eclipse-workspace\\Cucumber_Task\\Excel folder\\FaceBookValues.xlsx","Sheet1",3,1);
		TextBox(passWord, value2);
	}

	@Then("To click the button")
	public void toClickTheButton() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement loginButton = f.getLoginButton();
		clickButton(loginButton);
	}

	@Given("To use edge browser")
	public void toUseEdgeBrowser() {
	    
		edgeConfiguration();
		maximizeWindow();
	}

	@When("To use facebook url")
	public void toUseFacebookUrl() {
	    
		launchUrl("https://www.facebook.com/");
		getcurrentUrl();
	}

	@When("To click the button to create a new account")
	public void toClickTheButtonToCreateANewAccount() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement createNewAccount = f.getCreateNewAccount();
		clickButton(createNewAccount);
	}

	@When("To pass values to firstname")
	public void toPassValuesToFirstname() throws IOException {
	 
		FacebookPojo f = new FacebookPojo();
		WebElement firstName = f.getFirstName();
		String value3 = excelRead("C:\\Users\\Ragunath\\eclipse-workspace\\Cucumber_Task\\Excel folder\\FaceBookValues.xlsx","Sheet1",5,1);
		TextBox(firstName, value3);	
		
	}

	@When("To pass values to surname")
	public void toPassValuesToSurname() throws IOException {
		
		FacebookPojo f = new FacebookPojo();
		WebElement surName = f.getSurName();
		String value4 = excelRead("C:\\Users\\Ragunath\\eclipse-workspace\\Cucumber_Task\\Excel folder\\FaceBookValues.xlsx","Sheet1",6,1);
		TextBox(surName, value4);
	}

	@When("To pass values to mobile number")
	public void toPassValuesToMobileNumber() throws IOException {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement mobileNumber = f.getMobileNumber();
		String value5 = excelRead("C:\\Users\\Ragunath\\eclipse-workspace\\Cucumber_Task\\Excel folder\\FaceBookValues.xlsx","Sheet1",7,1);
		TextBox(mobileNumber, value5);
	}

	@When("To pass values to password")
	public void toPassValuesToPassword() throws IOException {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement password = f.getPassword();
		String value6 = excelRead("C:\\Users\\Ragunath\\eclipse-workspace\\Cucumber_Task\\Excel folder\\FaceBookValues.xlsx","Sheet1",8,1);
		TextBox(password, value6);
		
	}

	@Then("To use submit button to finish entries")
	public void toUseSubmitButtonToFinishEntries() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement submitButton = f.getSubmitButton();
		clickButton(submitButton);
	}


	
}
