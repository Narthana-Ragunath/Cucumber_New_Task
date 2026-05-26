package org.pom;

import org.baseclass.BaseClass;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.CacheLookup;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.FindBys;
import org.openqa.selenium.support.PageFactory;

public class FacebookPojo extends BaseClass{

	public FacebookPojo() {
		PageFactory.initElements(driver, this);
	}
	@CacheLookup
	@FindBy(xpath = "//input[@name='email']")
	private WebElement email;
	
	@CacheLookup
	@FindBy(xpath = "//input[@name='pass']")
	private WebElement passWord;
	
	@CacheLookup
	@FindBys({
		@FindBy(xpath = "(//div[@role='none'])[2]"),
		@FindBy(xpath = "//span[text()='Log in']")
		
	})
	private WebElement loginButton;
	
	@CacheLookup
	@FindBy(xpath = "//span[text()='Create new account']")
	private WebElement createNewAccount;
	
	@CacheLookup
	@FindBy(xpath = "//input[@id='_R_1cl2p4jikacppb6amH1_']")
	private WebElement firstName;
	
	@CacheLookup
	@FindBy(xpath = "//input[@id='_R_1kl2p4jikacppb6amH1_']")
	private WebElement surName;
	
	@CacheLookup
	@FindBy(xpath = "//div[@id='_r_4_']")
	private WebElement date;
	
	@CacheLookup
	@FindBy(xpath = "//div[@id='_r_a_']")
	private WebElement month;
	
	@CacheLookup
	@FindBy(xpath = "//div[@id='_r_g_']")
	private WebElement year;
	
	@CacheLookup
	@FindBy(xpath = "//div[text()='Female']")
	private WebElement gender;
	
	@CacheLookup
	@FindBy(xpath = "//input[@id='_R_6ad8p4jikacppb6amH1_']")
	private WebElement mobileNumber;
	
	@CacheLookup
	@FindBy(xpath = "//input[@id='_R_clap4jikacppb6amH1_']")
	private WebElement password;
	
	@CacheLookup
	@FindBy(xpath = "//input[@id='_R_6ad8p4jikacppb6amH1_']")
	private WebElement submitButton;

	public WebElement getEmail() {
		return email;
	}

	public WebElement getPassWord() {
		return passWord;
	}

	public WebElement getLoginButton() {
		return loginButton;
	}

	public WebElement getCreateNewAccount() {
		return createNewAccount;
	}

	public WebElement getFirstName() {
		return firstName;
	}

	public WebElement getSurName() {
		return surName;
	}

	public WebElement getDate() {
		return date;
	}

	public WebElement getMonth() {
		return month;
	}

	public WebElement getYear() {
		return year;
	}

	public WebElement getGender() {
		return gender;
	}

	public WebElement getMobileNumber() {
		return mobileNumber;
	}

	public WebElement getPassword() {
		return password;
	}

	public WebElement getSubmitButton() {
		return submitButton;
	}

	
	
	
}
