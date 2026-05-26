package org.stepdefinition;

import org.baseclass.BaseClass;
import org.openqa.selenium.WebElement;
import org.pom.AdactinPojo;

import cucumber.api.java.en.Given;
import cucumber.api.java.en.Then;
import cucumber.api.java.en.When;
import cucumber.api.java.jv.Lan;

public class AdactinMultipleScenario extends BaseClass {

	@Given("To use edge configuration")
	public void toUseEdgeConfiguration() {
	    
		edgeConfiguration();
		maximizeWindow();
	}

	@When("To launch the Adactin Hotel url")
	public void toLaunchTheAdactinHotelUrl() {
	    
		launchUrl("https://adactinhotelapp.com/");
		getcurrentUrl();
	}

	@When("To fill the value for username in the textbox")
	public void toFillTheValueForUsernameInTheTextbox() {
	    
		AdactinPojo a = new AdactinPojo();
		WebElement userName = a.getUserName();
		TextBox(userName, "rn15021992");
		
	}
	
	@Given("To use firefox configuration")
	public void toUseFirefoxConfiguration() {
	    
		firefoxBrowserConfiguration();
		maximizeWindow();
	}
	
	@When("To launch the Adactin webpage")
	public void toLaunchTheAdactinWebpage() {
	    
		launchUrl("https://adactinhotelapp.com/");
		getcurrentUrl();
		
	}
	
	@When("To fill the value for password in the textbox")
	public void toFillTheValueForPasswordInTheTextbox() {
	    
		AdactinPojo a = new AdactinPojo();
		WebElement passWord = a.getPassWord();
		TextBox(passWord, "RaguNarthu1502");
		
	}

	@Then("To enter the button")
	public void toEnterTheButton() {
	    
		AdactinPojo a = new AdactinPojo();
		WebElement sendButton = a.getSendButton();
		clickButton(sendButton);
		
	}
	
}
