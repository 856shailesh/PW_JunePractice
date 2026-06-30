import { test, expect } from "../src/fixtures/pagefixtures";

test.beforeEach(async ({ loginPage  }) => {
    await loginPage.goToLoginPage();
})

test('login page title test', async ({loginPage}) => {
    const pageTitle = await loginPage.getLoginPageTitle();
    console.log("login page title is , ", pageTitle);
    expect(pageTitle).toBe('Account Login');
})

test('forget password link exist test', async ({loginPage}) => {
    expect(await loginPage.isForgetPwdLinkExist()).toBeTruthy(); // Assert
})

test('user is able to login to app test', async ({loginPage, homePage}) => {
    await loginPage.doLogin('856shaileshkumar@gmail.com', 'IloveIndia');
    expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();
    expect.soft(await homePage.getHomePageTitle()).toBe('My Accountt');
})
