package org.stepdefinition;

import org.baseclass.BaseClass;
import org.openqa.selenium.WebElement;
import org.pom.FacebookPojo;

import cucumber.api.java.en.Given;
import cucumber.api.java.en.Then;
import cucumber.api.java.en.When;

public class LoginFacebook extends BaseClass{

	@Given("To open firefox browser window")
	public void toOpenFirefoxBrowserWindow() {
	    
		firefoxBrowserConfiguration();
		maximizeWindow();
		
	}

	@When("To launch the website url")
	public void toLaunchTheWebsiteUrl() {
	    
		launchUrl("https://www.facebook.com/");
		getcurrentUrl();
		
	}

	@When("To enter valid {string} on email textbox")
	public void toEnterValidOnEmailTextbox(String mail) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement email = f.getEmail();
		TextBox(email, mail);
		
	}

	@When("To enter valid {string} on password textbox")
	public void toEnterValidOnPasswordTextbox(String pass) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement passWord = f.getPassWord();
		TextBox(passWord, pass);
		
	}

	@When("To enter the  button")
	public void toEnterTheButton() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement loginButton = f.getLoginButton();
		clickButton(loginButton);
		
	}
	
	@Given("To open chrome browser window")
	public void toOpenChromeBrowserWindow() {
	    
		chromeBrowserConfiguration();
		maximizeWindow();
	}

	@When("To launch the url")
	public void toLaunchTheUrl() {
	    
		launchUrl("https://www.facebook.com/");
		getcurrentUrl();
	}

	@When("To enter valid value on email textbox")
	public void toEnterValidValueOnEmailTextbox() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement email = f.getEmail();
		TextBox(email, "narthanapugal@ovi.com");
		
	}

	@When("To enter valid value on password textbox")
	public void toEnterValidValueOnPasswordTextbox() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement passWord = f.getPassWord();
		TextBox(passWord, "anaragu@1208");
		
	}

	@When("To use the login button for click")
	public void toUseTheLoginButtonForClick() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement loginButton = f.getLoginButton();
		clickButton(loginButton);
		
	}
	
}
