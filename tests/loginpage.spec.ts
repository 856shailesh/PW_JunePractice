import { test, expect } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage";

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
})

test('login page title test', async ({ page }) => {
    let loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    const pageTitle = await loginPage.getLoginPageTitle();
    console.log("login page title is , ", pageTitle);
    expect(pageTitle).toBe('Account Login');
})

test('forget password link exist test', async ({ page }) => {
    let loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    expect(await loginPage.isForgetPwdLinkExist()).toBeTruthy(); // Assert
})
