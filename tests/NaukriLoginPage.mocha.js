const { chromium } = require('playwright');
const { assert } = require('chai');
const fs = require('node:fs');
const path = require('node:path');
const { NaukriLoginPage } = require('../Pages/NaukriLoginPage');

//Maintain all test cases inside this file-- it is like a function used to group all related test cases together
//No need wait here in describe
 let browser;
 let page;
 let loginPageInstance;
const screenshotDirectory = path.resolve(__dirname, '..', 'Screenshot');

describe("User Login validation ", function () {
    this.timeout(60000);

    before('Browser launch', async () => {
        fs.mkdirSync(screenshotDirectory, { recursive: true });
        browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
        page = await browser.newPage();
        loginPageInstance = new NaukriLoginPage(page);
        
    });
    it("Verify Login page Title",async () => {
        await loginPageInstance.launchNaukri();
        const title = await page.title();
        console.log("Title of the page is: ", title);
        assert.strictEqual(title, "Jobs - Recruitment - Job Search - Employment - Job Vacancies - Naukri.com");
       
    });
    it("Verify if login navigation is successful", async () => {
        await loginPageInstance.loginNaukri("miyaawme@gmail.com", "123456");
        await page.waitForURL(/homepage/, { timeout: 30000 });
        assert.match(page.url(), /homepage/);
       
    });
    
    beforeEach('Before each test case', async function () {
        const testName = this.currentTest.title.replace(/[^a-z0-9_-]+/gi, '_');
        await page.screenshot({
            path: path.join(screenshotDirectory, `${testName}-before.png`)
        });
    });
    afterEach('After each test case', async function () {
        const testName = this.currentTest.title.replace(/[^a-z0-9_-]+/gi, '_');
        await page.screenshot({
            path: path.join(screenshotDirectory, `${testName}-after.png`)
        });
    });
    after('After all tests Suite', async () => {
       if (browser) {
           await browser.close();
       }
    });
    
    
});