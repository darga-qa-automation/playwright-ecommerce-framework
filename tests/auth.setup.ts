import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import loginData from '../testData/loginData.json';

const authFile = 'playwright/.auth/user.json';

setup('Login once and save session', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(loginData.validUser.username, loginData.validUser.password);

  // Make sure login really worked before saving
  await expect(page).toHaveURL(/inventory/);

  // Save the session (cookies) into a file
  await page.context().storageState({ path: authFile });
});