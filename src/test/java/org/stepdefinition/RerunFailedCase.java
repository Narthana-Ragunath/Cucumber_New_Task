package org.stepdefinition;

import org.junit.runner.RunWith;

import cucumber.api.CucumberOptions;
import cucumber.api.junit.Cucumber;

@RunWith(Cucumber.class)
@CucumberOptions(features = "@C:/Users/Ragunath/eclipse-workspace/Cucumber_Task/src/test/resources/AdactinScenarios.feature:5",
					glue = "org.stepdefinition")

public class RerunFailedCase {

}
