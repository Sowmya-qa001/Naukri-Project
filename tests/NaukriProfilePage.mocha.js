const { chromium } = require('playwright');
const { assert } = require('chai');
const fs = require('node:fs');
const path = require('node:path');
const { NaukriLoginPage } = require('../Pages/NaukriLoginPage');
const { NaukriHomePage } = require('../Pages/NaukriHomePage');
const { NaukriProfilePage } = require('../Pages/NaukriProfilePage');

   
    let browser;
    let page;
    let loginInstance;
    let naukriHomePage;
    let naukriProfilePage;
    const screenshotDirectory = path.resolve(__dirname, '..', 'Screenshot');
    
    
describe('Enter details to complete Profile', function () {  
    this.timeout(60000);
    before('launch Browser Successfully', async () => {
        fs.mkdirSync(screenshotDirectory, { recursive: true });
        browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
        page = await browser.newPage();
        loginInstance = new NaukriLoginPage(page);
        naukriHomePage = new NaukriHomePage(page);
        naukriProfilePage = new NaukriProfilePage(page);   
    }); 
   
    it("verify if Login is Successfull", async () => {     
         await loginInstance.launchNaukri();
         assert.strictEqual(await page.title(), "Jobs - Recruitment - Job Search - Employment - Job Vacancies - Naukri.com");      
         await loginInstance.loginNaukri("miyaawme@gmail.com", "123456");
         await page.waitForURL(/homepage/, { timeout: 30000 });
         assert.match(page.url(), /homepage/);
         console.log("Login is Successfull");
    });
    
    it("Verify if user is able to click on Complete Profile", async () => {
     
        await naukriHomePage.clickCompleteProfile();
        await page.waitForURL(/profile/, { timeout: 30000 });
        assert.match(page.url(), /profile/);
        const profileName = page.getByText("Sowmya Manickavasakam", { exact: true });
        await profileName.waitFor({ state: 'visible', timeout: 30000 });
        assert.isTrue(await profileName.isVisible());
    });

    it.skip("Upload Resume", async () => {
        
        await naukriProfilePage.UploadResume();
    });

    it("Update Resume Headline", async () => {
        await naukriProfilePage.updateResumeHeadline("Automation Test Engineer (8+ Years) | Selenium, Java, CI/CD & Test Frameworks | Cutting Regression Time.");
    });
    it("Update Key Skills", async () => {
        let testName = ['Java', 'Selenium', 'Javascript', 'Playwright', 'Mocha', 'Junit', 'TestNG', 'Cucumber', 'POstman', 'Jira', 'GIT'];
        await naukriProfilePage.updateKeySkills(testName);
    }); 
    it('verify updating Employemet details', async ()=> {
    await naukriProfilePage.updateEmployement();
        
    })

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

















