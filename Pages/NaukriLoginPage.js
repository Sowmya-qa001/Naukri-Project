exports.NaukriLoginPage = class NaukriLoginPage {
    constructor(page) {
        this.page = page;
        this.goTOLogin = this.page.locator("//a[@title='Jobseeker Login']");
        this.enterUsername = this.page.getByPlaceholder("Enter your active Email ID / Username");
        this.Password = this.page.getByPlaceholder("Enter your password");
        this.loginToNaukri = this.page.locator("//button[@type='submit']");

    }

    async launchNaukri() {
        await this.page.goto("https://www.naukri.com/");
    }
    async loginNaukri(email, password) {
        await this.goTOLogin.click();
        await this.enterUsername.fill(email);
        await this.Password.fill(password);
        await this.loginToNaukri.click();
    }
};
