import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import loginData from '../testData/loginData.json';

// Login tests must start logged OUT
test.use({ storageState: { cookies: [], origins: [] } });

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

  // ---------- NEW TESTS START HERE ----------

  test('TC_03 - Verify error for wrong password @negative @regression', async ({ page }) => {
    await loginPage.login(loginData.validUser.username, loginData.invalidData.wrongPassword);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(loginData.messages.invalidCredentials);
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('TC_04 - Verify locked out user cannot login @negative @regression', async () => {
    await loginPage.login(loginData.lockedUser.username, loginData.lockedUser.password);

    await expect(loginPage.errorMessage).toHaveText(loginData.messages.lockedOut);
  });

  test('TC_05 - Verify error when username is empty @negative @regression', async () => {
    await loginPage.login('', loginData.validUser.password);

    await expect(loginPage.errorMessage).toHaveText(loginData.messages.usernameRequired);
  });

  test('TC_06 - Verify error when password is empty @negative @regression', async () => {
    await loginPage.login(loginData.validUser.username, '');

    await expect(loginPage.errorMessage).toHaveText(loginData.messages.passwordRequired);
  });

  // ---------- NEW TESTS END HERE ----------

}); // <-- this is the END of test.describe