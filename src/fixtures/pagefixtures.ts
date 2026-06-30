import { test as baseTest } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

//define types for page fixtures
type pageFixtures = {
    loginPage: LoginPage;
    homePage: HomePage;
}

//extend playwright base test:
export let test = baseTest.extend<pageFixtures>({
    loginPage: async ({ page }, use) => {
        let loginPage = new LoginPage(page);
        await use(loginPage);
    },

    homePage: async ({ page }, use) => {
        let homePage = new HomePage(page);
        await use(homePage);
    },
});

export { expect } from '@playwright/test';