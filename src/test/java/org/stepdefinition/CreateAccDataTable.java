package org.stepdefinition;

import java.util.List;
import java.util.Map;

import org.baseclass.BaseClass;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebElement;
import org.pom.FacebookPojo;

import cucumber.api.Scenario;
import cucumber.api.java.en.Given;
import cucumber.api.java.en.Then;
import cucumber.api.java.en.When;

public class CreateAccDataTable extends BaseClass{
	
	@Given("To use chrome browser")
	public void toUseChromeBrowser() {
	    
		chromeBrowserConfiguration();
		maximizeWindow();
		
	}

	@When("To use facebook website")
	public void toUseFacebookWebsite() {
	    
		launchUrl("https://www.facebook.com/");
		getcurrentUrl();
		
	}

	@When("To click create new account button")
	public void toClickCreateNewAccountButton() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement createNewAccount = f.getCreateNewAccount();
		clickButton(createNewAccount);
		
	}

	@When("To fill firstname")
	public void toFillFirstname(io.cucumber.datatable.DataTable dataTable) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement firstName = f.getFirstName();
		
		List<String> asList = dataTable.asList();
		TextBox(firstName, asList.get(1));
		
	}

	@When("To fill surname")
	public void toFillSurname(io.cucumber.datatable.DataTable dataTable) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement surName = f.getSurName();
		
		List<List<String>> asLists = dataTable.asLists();
		TextBox(surName, asLists.get(2).get(2));
		
	}

	@When("To click date in dropdown")
	public void toClickDateInDropdown() {
	    
//		FacebookPojo f = new FacebookPojo();
//		WebElement date = f.getDate();
//		dropDownText(date, "12");
		
	}

	@When("To click month in dropdown")
	public void toClickMonthInDropdown() {
	    
//		FacebookPojo f = new FacebookPojo();
//		WebElement month = f.getMonth();
//		dropDownText(month, "August");
		
	}

	@When("To clcik year in dropdown")
	public void toClcikYearInDropdown() {
	    
//		FacebookPojo f = new FacebookPojo();
//		WebElement year = f.getYear();
//		dropDownText(year, "1995");
//		
	}

	@When("To click gender in dropdown")
	public void toClickGenderInDropdown( ) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement gender = f.getGender();
		clickButton(gender);
		
//		if(s.isFailed())
//		{
//			TakesScreenshot ts = (TakesScreenshot) driver;
//			byte[] screenshotAs = ts.getScreenshotAs(OutputType.BYTES);
//			
//			s.embed(screenshotAs, "png");
//			System.out.println("Failed scenario : " +s.getName() );
//		}
		
	}

	@When("To enter mobile number")
	public void toEnterMobileNumber(io.cucumber.datatable.DataTable dataTable) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement mobileNumber = f.getMobileNumber();
		
		Map<String, String> asMap = dataTable.asMap(String.class, String.class);
		TextBox(mobileNumber, asMap.get("Thanjavur"));
		
	}

	@When("To enter password")
	public void toEnterPassword(io.cucumber.datatable.DataTable dataTable) {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement password = f.getPassword();
		
		List<Map<String,String>> asMaps = dataTable.asMaps();
		TextBox(password, asMaps.get(2).get("Mail"));
		
		
	}

	@When("To click submit button")
	public void toClickSubmitButton() {
	    
		FacebookPojo f = new FacebookPojo();
		WebElement submitButton = f.getSubmitButton();
		clickButton(submitButton);
		
	}

	@Then("To close the page completely")
	public void toCloseThePageCompletely() {
	    
//		closeBrowser();
		
	}

}
