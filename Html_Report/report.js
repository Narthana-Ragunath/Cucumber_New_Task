$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("C:/Users/Ragunath/eclipse-workspace/Cucumber_Task/src/test/resources/LoginAndCreateAcc.feature");
formatter.feature({
  "name": "To do Facebook functionalities for login",
  "description": "",
  "keyword": "Feature",
  "tags": [
    {
      "name": "@FacebookLogin"
    }
  ]
});
formatter.scenarioOutline({
  "name": "To pass positive and negative username and password",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "To use firefox browser configuration",
  "keyword": "Given "
});
formatter.step({
  "name": "To launch the url for test",
  "keyword": "When "
});
formatter.step({
  "name": "To fill positive and negative \"\u003ceMailDatas\u003e\" in the textbox",
  "keyword": "And "
});
formatter.step({
  "name": "To pass positive and negative \"\u003cPassDatas\u003e\" in the textbox",
  "keyword": "And "
});
formatter.step({
  "name": "To click the button to complete login",
  "keyword": "Then "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "eMailDatas",
        "PassDatas"
      ]
    },
    {
      "cells": [
        "facebook@gmail.com",
        "janedoe@12"
      ]
    },
    {
      "cells": [
        "rn1502@gmail.com",
        "johndoe@19"
      ]
    },
    {
      "cells": [
        "narthanapugal@gmail.com",
        "lisa@1208"
      ]
    },
    {
      "cells": [
        "narthanaragu@gmail.com",
        "ragu@1502"
      ]
    }
  ]
});
formatter.scenario({
  "name": "To pass positive and negative username and password",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@FacebookLogin"
    }
  ]
});
formatter.before({
  "error_message": "java.lang.NullPointerException: Cannot invoke \"org.openqa.selenium.WebDriver.manage()\" because \"org.baseclass.BaseClass.driver\" is null\r\n\tat org.baseclass.BaseClass.maximizeWindow(BaseClass.java:66)\r\n\tat org.stepdefinition.Hooks.preCond2(Hooks.java:30)\r\n\tat java.base/jdk.internal.reflect.DirectMethodHandleAccessor.invoke(DirectMethodHandleAccessor.java:103)\r\n\tat java.base/java.lang.reflect.Method.invoke(Method.java:580)\r\n\tat cucumber.runtime.Utils$1.call(Utils.java:26)\r\n\tat cucumber.runtime.Timeout.timeout(Timeout.java:16)\r\n\tat cucumber.runtime.Utils.invoke(Utils.java:20)\r\n\tat cucumber.runtime.java.JavaHookDefinition.execute(JavaHookDefinition.java:60)\r\n\tat cucumber.runner.HookDefinitionMatch.runStep(HookDefinitionMatch.java:16)\r\n\tat cucumber.runner.TestStep.executeStep(TestStep.java:63)\r\n\tat cucumber.runner.TestStep.run(TestStep.java:49)\r\n\tat cucumber.runner.TestCase.run(TestCase.java:40)\r\n\tat cucumber.runner.Runner.runPickle(Runner.java:40)\r\n\tat cucumber.runtime.junit.PickleRunners$NoStepDescriptions.run(PickleRunners.java:146)\r\n\tat cucumber.runtime.junit.FeatureRunner.runChild(FeatureRunner.java:68)\r\n\tat cucumber.runtime.junit.FeatureRunner.runChild(FeatureRunner.java:23)\r\n\tat org.junit.runners.ParentRunner$3.run(ParentRunner.java:290)\r\n\tat org.junit.runners.ParentRunner$1.schedule(ParentRunner.java:71)\r\n\tat org.junit.runners.ParentRunner.runChildren(ParentRunner.java:288)\r\n\tat org.junit.runners.ParentRunner.access$000(ParentRunner.java:58)\r\n\tat org.junit.runners.ParentRunner$2.evaluate(ParentRunner.java:268)\r\n\tat org.junit.runners.ParentRunner.run(ParentRunner.java:363)\r\n\tat cucumber.runtime.junit.FeatureRunner.run(FeatureRunner.java:73)\r\n\tat cucumber.api.junit.Cucumber.runChild(Cucumber.java:124)\r\n\tat cucumber.api.junit.Cucumber.runChild(Cucumber.java:65)\r\n\tat org.junit.runners.ParentRunner$3.run(ParentRunner.java:290)\r\n\tat org.junit.runners.ParentRunner$1.schedule(ParentRunner.java:71)\r\n\tat org.junit.runners.ParentRunner.runChildren(ParentRunner.java:288)\r\n\tat org.junit.runners.ParentRunner.access$000(ParentRunner.java:58)\r\n\tat org.junit.runners.ParentRunner$2.evaluate(ParentRunner.java:268)\r\n\tat cucumber.api.junit.Cucumber$1.evaluate(Cucumber.java:133)\r\n\tat org.junit.internal.runners.statements.RunAfters.evaluate(RunAfters.java:27)\r\n\tat org.junit.runners.ParentRunner.run(ParentRunner.java:363)\r\n\tat org.eclipse.jdt.internal.junit4.runner.JUnit4TestReference.run(JUnit4TestReference.java:93)\r\n\tat org.eclipse.jdt.internal.junit.runner.TestExecution.run(TestExecution.java:40)\r\n\tat org.eclipse.jdt.internal.junit.runner.RemoteTestRunner.runTests(RemoteTestRunner.java:520)\r\n\tat org.eclipse.jdt.internal.junit.runner.RemoteTestRunner.runTests(RemoteTestRunner.java:748)\r\n\tat org.eclipse.jdt.internal.junit.runner.RemoteTestRunner.run(RemoteTestRunner.java:443)\r\n\tat org.eclipse.jdt.internal.junit.runner.RemoteTestRunner.main(RemoteTestRunner.java:211)\r\n",
  "status": "failed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "To use firefox browser configuration",
  "keyword": "Given "
});
formatter.match({
  "location": "FaceBookOutline.toUseFirefoxBrowserConfiguration()"
});
formatter.result({
  "status": "skipped"
});
formatter.step({
  "name": "To launch the url for test",
  "keyword": "When "
});
formatter.match({
  "location": "FaceBookOutline.toLaunchTheUrlForTest()"
});
formatter.result({
  "status": "skipped"
});
formatter.step({
  "name": "To fill positive and negative \"facebook@gmail.com\" in the textbox",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toFillPositiveAndNegativeInTheTextbox(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.step({
  "name": "To pass positive and negative \"janedoe@12\" in the textbox",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassPositiveAndNegativeInTheTextbox(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.step({
  "name": "To click the button to complete login",
  "keyword": "Then "
});
formatter.match({
  "location": "FaceBookOutline.toClickTheButtonToCompleteLogin()"
});
formatter.result({
  "status": "skipped"
});
formatter.after({
  "status": "passed"
});
formatter.embedding("image/png", "embedded0.png");
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "To pass positive and negative username and password",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@FacebookLogin"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "To use firefox browser configuration",
  "keyword": "Given "
});
formatter.match({
  "location": "FaceBookOutline.toUseFirefoxBrowserConfiguration()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To launch the url for test",
  "keyword": "When "
});
formatter.match({
  "location": "FaceBookOutline.toLaunchTheUrlForTest()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To fill positive and negative \"rn1502@gmail.com\" in the textbox",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toFillPositiveAndNegativeInTheTextbox(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass positive and negative \"johndoe@19\" in the textbox",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassPositiveAndNegativeInTheTextbox(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To click the button to complete login",
  "keyword": "Then "
});
formatter.match({
  "location": "FaceBookOutline.toClickTheButtonToCompleteLogin()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "To pass positive and negative username and password",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@FacebookLogin"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "To use firefox browser configuration",
  "keyword": "Given "
});
formatter.match({
  "location": "FaceBookOutline.toUseFirefoxBrowserConfiguration()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To launch the url for test",
  "keyword": "When "
});
formatter.match({
  "location": "FaceBookOutline.toLaunchTheUrlForTest()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To fill positive and negative \"narthanapugal@gmail.com\" in the textbox",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toFillPositiveAndNegativeInTheTextbox(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass positive and negative \"lisa@1208\" in the textbox",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassPositiveAndNegativeInTheTextbox(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To click the button to complete login",
  "keyword": "Then "
});
formatter.match({
  "location": "FaceBookOutline.toClickTheButtonToCompleteLogin()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "To pass positive and negative username and password",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@FacebookLogin"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "To use firefox browser configuration",
  "keyword": "Given "
});
formatter.match({
  "location": "FaceBookOutline.toUseFirefoxBrowserConfiguration()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To launch the url for test",
  "keyword": "When "
});
formatter.match({
  "location": "FaceBookOutline.toLaunchTheUrlForTest()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To fill positive and negative \"narthanaragu@gmail.com\" in the textbox",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toFillPositiveAndNegativeInTheTextbox(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass positive and negative \"ragu@1502\" in the textbox",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassPositiveAndNegativeInTheTextbox(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To click the button to complete login",
  "keyword": "Then "
});
formatter.match({
  "location": "FaceBookOutline.toClickTheButtonToCompleteLogin()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenarioOutline({
  "name": "To create valid facebook account",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@FacebookCreate"
    }
  ]
});
formatter.step({
  "name": "To use edge browser window",
  "keyword": "Given "
});
formatter.step({
  "name": "To use facebook url to create account",
  "keyword": "When "
});
formatter.step({
  "name": "To click the button to create a account for login",
  "keyword": "And "
});
formatter.step({
  "name": "To pass values to \"\u003cfirstnameDatas\u003e\" for firstname",
  "keyword": "And "
});
formatter.step({
  "name": "To pass values to \"\u003csurnameDatas\u003e\" for surname",
  "keyword": "And "
});
formatter.step({
  "name": "To pass values to \"\u003cmobileDatas\u003e\" for mobile number",
  "keyword": "And "
});
formatter.step({
  "name": "To pass values to \"\u003cPassWordDatas\u003e\" for password",
  "keyword": "And "
});
formatter.step({
  "name": "To use submit button to finish entries",
  "keyword": "Then "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "firstnameDatas",
        "surnameDatas",
        "mobileDatas",
        "PassWordDatas"
      ]
    },
    {
      "cells": [
        "Rithuva",
        "Aravindh",
        "9874562384",
        "janedoe@12"
      ]
    },
    {
      "cells": [
        "Rishika",
        "Rama",
        "7894563219",
        "johndoe@19"
      ]
    },
    {
      "cells": [
        "Ragunath",
        "Mohan",
        "8974523978",
        "lisa@1208"
      ]
    },
    {
      "cells": [
        "Narthana",
        "Pugalendhi",
        "6987542359",
        "ragu@1502"
      ]
    }
  ]
});
formatter.scenario({
  "name": "To create valid facebook account",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@FacebookLogin"
    },
    {
      "name": "@FacebookCreate"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "To use edge browser window",
  "keyword": "Given "
});
formatter.match({
  "location": "FaceBookOutline.toUseEdgeBrowserWindow()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To use facebook url to create account",
  "keyword": "When "
});
formatter.match({
  "location": "FaceBookOutline.toUseFacebookUrlToCreateAccount()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To click the button to create a account for login",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toClickTheButtonToCreateAAccountForLogin()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"Rithuva\" for firstname",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForFirstname(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"Aravindh\" for surname",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForSurname(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"9874562384\" for mobile number",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForMobileNumber(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"janedoe@12\" for password",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForPassword(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To use submit button to finish entries",
  "keyword": "Then "
});
formatter.match({
  "location": "LoginAndCreateAccount.toUseSubmitButtonToFinishEntries()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "To create valid facebook account",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@FacebookLogin"
    },
    {
      "name": "@FacebookCreate"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "To use edge browser window",
  "keyword": "Given "
});
formatter.match({
  "location": "FaceBookOutline.toUseEdgeBrowserWindow()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To use facebook url to create account",
  "keyword": "When "
});
formatter.match({
  "location": "FaceBookOutline.toUseFacebookUrlToCreateAccount()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To click the button to create a account for login",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toClickTheButtonToCreateAAccountForLogin()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"Rishika\" for firstname",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForFirstname(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"Rama\" for surname",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForSurname(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"7894563219\" for mobile number",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForMobileNumber(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"johndoe@19\" for password",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForPassword(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To use submit button to finish entries",
  "keyword": "Then "
});
formatter.match({
  "location": "LoginAndCreateAccount.toUseSubmitButtonToFinishEntries()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "To create valid facebook account",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@FacebookLogin"
    },
    {
      "name": "@FacebookCreate"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "To use edge browser window",
  "keyword": "Given "
});
formatter.match({
  "location": "FaceBookOutline.toUseEdgeBrowserWindow()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To use facebook url to create account",
  "keyword": "When "
});
formatter.match({
  "location": "FaceBookOutline.toUseFacebookUrlToCreateAccount()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To click the button to create a account for login",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toClickTheButtonToCreateAAccountForLogin()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"Ragunath\" for firstname",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForFirstname(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"Mohan\" for surname",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForSurname(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"8974523978\" for mobile number",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForMobileNumber(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"lisa@1208\" for password",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForPassword(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To use submit button to finish entries",
  "keyword": "Then "
});
formatter.match({
  "location": "LoginAndCreateAccount.toUseSubmitButtonToFinishEntries()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "To create valid facebook account",
  "description": "",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@FacebookLogin"
    },
    {
      "name": "@FacebookCreate"
    }
  ]
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "To use edge browser window",
  "keyword": "Given "
});
formatter.match({
  "location": "FaceBookOutline.toUseEdgeBrowserWindow()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To use facebook url to create account",
  "keyword": "When "
});
formatter.match({
  "location": "FaceBookOutline.toUseFacebookUrlToCreateAccount()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To click the button to create a account for login",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toClickTheButtonToCreateAAccountForLogin()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"Narthana\" for firstname",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForFirstname(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"Pugalendhi\" for surname",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForSurname(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"6987542359\" for mobile number",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForMobileNumber(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To pass values to \"ragu@1502\" for password",
  "keyword": "And "
});
formatter.match({
  "location": "FaceBookOutline.toPassValuesToForPassword(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "To use submit button to finish entries",
  "keyword": "Then "
});
formatter.match({
  "location": "LoginAndCreateAccount.toUseSubmitButtonToFinishEntries()"
});
formatter.result({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
});