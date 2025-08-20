import { test, expect } from '@playwright/test';
import { PageFactory } from '../utils/pageFactory';
import users from '../data/users.json';
import { logger } from '../utils/logging';
import BrowserContext from '../utils/BrowserContext';
import { LoginPage } from '../pages/loginPage';

// Test constants
const EXPECTED_ERROR_MESSAGE = 'Username and password do not match';
const INVENTORY_URL = '/inventory.html';

let loginPage: LoginPage;

test.beforeEach(async () => {
  loginPage = PageFactory.getPage('LoginPage') as LoginPage;
  await loginPage.init();
  await loginPage.navigate('/');
});

test('standard user can login', async () => {
  const loginResult = await loginPage.login(users.standardUser.username, users.standardUser.password);
  expect(loginResult).toBeTruthy();
  expect(loginPage.page.url()).toContain(INVENTORY_URL);
  logger.info('Standard user login test passed');
});

test('invalid user cannot login', async () => {
  const loginResult = await loginPage.login(users.invalid_user.username, users.invalid_user.password);
  expect(loginResult).toBeFalsy();
  expect(await loginPage.hasErrorMessage()).toBeTruthy();
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toContain(EXPECTED_ERROR_MESSAGE);
  logger.info('Invalid user login test passed');
});

test.afterEach(async () => {
  await loginPage.page.close();
  await BrowserContext.closeInstance();
});