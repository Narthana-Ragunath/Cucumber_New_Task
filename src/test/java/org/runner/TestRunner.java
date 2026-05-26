package org.runner;

import org.junit.AfterClass;
import org.junit.runner.RunWith;
import org.stepdefinition.JvmReport;

import cucumber.api.CucumberOptions;
import cucumber.api.SnippetType;
import cucumber.api.junit.Cucumber;
import net.masterthought.cucumber.ReportBuilder;

@RunWith(Cucumber.class)
@CucumberOptions(features = "C:\\Users\\Ragunath\\eclipse-workspace\\Cucumber_Task\\src\\test\\resources",
glue = "org.stepdefinition",
monochrome = true,
dryRun = false,
strict = true,
snippets = SnippetType.CAMELCASE,
tags = "@FacebookLogin,@FacebookCreate",
plugin = {"html:Html_Report","junit:junit_Report//junit.xml","json:json_Report//jsonReport.json","rerun:Rerun_Report//rerun.txt"})

public class TestRunner {

	@AfterClass
	public static void repo() {
		
		JvmReport.report("C:\\Users\\Ragunath\\eclipse-workspace\\Cucumber_Task\\json_Report\\jsonReport.json");

	}
	
}
