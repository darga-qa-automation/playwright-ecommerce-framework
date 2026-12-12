import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import loginData from '../testData/loginData.json';

test.describe('Login & Logout Module', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.goto();
  });

  test('TC_01 - Verify user can login with valid credentials @smoke @regression', async ({ page }) => {
    await loginPage.login(loginData.validUser.username, loginData.validUser.password);

    await expect(page).toHaveURL(/inventory/);
    await expect(productsPage.pageTitle).toHaveText('Products');
  });

  test('TC_02 - Verify user can logout successfully @smoke @regression', async ({ page }) => {
    await loginPage.login(loginData.validUser.username, loginData.validUser.password);
    await expect(page).toHaveURL(/inventory/);

    await productsPage.logout();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});