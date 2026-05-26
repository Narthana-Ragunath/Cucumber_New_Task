package org.stepdefinition;

import org.baseclass.BaseClass;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;

import cucumber.api.Scenario;
import cucumber.api.java.After;
import cucumber.api.java.Before;

public class Hooks extends BaseClass{

	@Before(order = 30)
	public void preCond() {
		
			System.out.println("Hooks Started");
		
	}
	
	@Before(order = 20)
	public void preCond1() {
		
		chromeBrowserConfiguration();

	}
	
	@Before(order = 10)
	public void preCond2() {
		
		maximizeWindow();

	}
	
	@After(order = 20)
	public void postCond() {
		
		System.out.println("Hooks Closed");

	}
	
	@After(order = 10)
	public void postCond1(Scenario s) {
		
		if(s.isFailed()) {
			
			TakesScreenshot ts = (TakesScreenshot) driver;
			byte[] screenshotAs = ts.getScreenshotAs(OutputType.BYTES);
			s.embed(screenshotAs, "image/png");
			System.out.println("Failed Scenarios : " + s.getName());
		}

	}
	
	@After(order = 5)
	private void postCond2() {
		
		closeBrowser();

	}
}
