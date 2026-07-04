import { test, expect } from '../src/fixtures/pagefixtures';


test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin(process.env.USERNAME!, process.env.PASSWORD!);
});

//Data Provider

test('comp logo exist on Home Page', async ({ basePage}) => {
    expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('search box exist on Home Page', async ({ productInfoPage}) => {
    expect(await productInfoPage.isSearchBoxVisible()).toBeTruthy();
})

test('footer exist on Home Page', async ({ basePage}) => {
    expect(await basePage.getPageFootersCount()).toBe(16);
})

test(`Verify product images count`, async ({ homePage, searchResultsPage, productInfoPage }) => {
    await homePage.doSearch('macbook');
    await searchResultsPage.selectProduct('MacBook Pro');
    let imgCount = await productInfoPage.getProductImagesCount();
    console.log("total images ", imgCount);
    expect(imgCount).toBe(4);
});

test(`Verify product Information data `, async ({ homePage, searchResultsPage, productInfoPage }) => {
    await homePage.doSearch('macbook');
    await searchResultsPage.selectProduct('MacBook Pro');
    let actualProductInfoMap = await productInfoPage.getProductInfo();
    console.log("Actual data ", actualProductInfoMap);
    expect.soft(actualProductInfoMap.get('ProductHeader')).toBe('MacBook Pro');
    expect.soft(actualProductInfoMap.get('Brand')).toBe('Apple');
    expect.soft(actualProductInfoMap.get('Product Code')).toBe('Product 18');
    expect.soft(actualProductInfoMap.get('Reward Points')).toBe('800');
    expect.soft(actualProductInfoMap.get('Availability')).toBe('Out Of Stock');
    expect.soft(actualProductInfoMap.get('Product Price')).toBe('$2,000.00');
    expect.soft(actualProductInfoMap.get('ExTaxPrice')).toBe('$2,000.00');
});

test('company logo exist on Product Page', async ({ basePage}) => {
    expect(await basePage.isLogoVisible()).toBeTruthy();
})