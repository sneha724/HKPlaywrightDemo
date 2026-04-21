import { Page, Locator, expect } from '@playwright/test';
import { config } from '../config';
import * as testData from '../test-data/test-data/loginData.json';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly logoutButton: Locator;
  readonly Practice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('#submit');
    this.successMessage = page.locator('.post-title'); // "Logged In Successfully"
    this.logoutButton = page.getByRole('link', { name: 'Log out' });
    this.Practice = page.getByRole('link', { name: 'Practice', exact: true });

  }

  async goto() {
    await this.page.goto('https://practicetestautomation.com/practice-test-login/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async loginWithConfig() {
  await this.usernameInput.fill(config.credentials.username);
  await this.passwordInput.fill(config.credentials.password);
  await this.submitButton.click();
}

  async verifyLoginSuccess() {
    await expect(this.successMessage).toHaveText('Logged In Successfully');
    const message = await this.successMessage.textContent();
    console.log(`Success Message: ${message}`);
    console.log(this.verifyLoginSuccess)
    
  }
  async logout() {
    await this.logoutButton.click();
    console.log("Logout Successfully!")
  }
async navigateToPractice() {
  await this.Practice.click();
  console.log("Navigated to Practice Page!")

}
}