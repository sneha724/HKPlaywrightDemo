import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { config } from '../config';
import * as testData from '../test-data/test-data/loginData.json';

test('Login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('student', 'Password123');
  await loginPage.verifyLoginSuccess();
  await loginPage.logout();
  
});

test('Login test using config', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.loginWithConfig();
  await loginPage.verifyLoginSuccess();
});

test('Login using JSON data', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(
    testData.validUser.username,
    testData.validUser.password
  );

  await loginPage.verifyLoginSuccess();
});

