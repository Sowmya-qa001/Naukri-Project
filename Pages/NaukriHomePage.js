exports.NaukriHomePage = 
class NaukriHomePage {
    constructor(page) {
        this.page = page;
        this.clickOnCompleteProfile = this.page.getByText('Complete Profile');
    }    
    async clickCompleteProfile() {
        await this.clickOnCompleteProfile.click();
    }
}