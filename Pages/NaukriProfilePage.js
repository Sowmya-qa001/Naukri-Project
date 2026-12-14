exports.NaukriProfilePage = 
class NaukriProfilePage {
    constructor(page) {
        this.page = page;
        //this.clickOnEditProfile = this.page.getByText('Edit Profile');
        //Upload Resume locator
        this.clickOnUploadResume = this.page.getByText('Upload Resume');
        //Resume Healine locators
        this.resumeHeadline = this.page.locator("//span[@role='heading' and normalize-space()='Resume headline']");
        this.editResumeHeadline = this.resumeHeadline.locator('xpath=following-sibling::*[1]');
        this.clickOnEditResumeHeadline = this.page.locator("//textarea[@aria-label='Resume headline']");
        this.clickOnSaveProfile = this.page.locator("//button[@type='submit']");
        //Key Skills locators
        this.keySkills = this.page.locator("//span[@aria-label='Edit key skills']");
        this.addSkill = this.page.locator('#keySkillSugg');
        //this.skillSuggestion = this.page.locator("//ul[@id='sugLst_keySkillSugg']//li");
        this.skillSuggestion = this.page.locator('#sugLst_keySkillSugg li:visible');
        //CROSS LAYER LOCATOR
        this.profileUpdatedLayer = this.page.locator('.profileUpdatedProLayer');
        this.closeProfileUpdatedLayer = this.profileUpdatedLayer.locator('[aria-label="Close"]');
        this.profileOverlay = this.page.locator('.ltLayer.open');
        this.saveKeyskills = this.page.locator("#saveKeySkills");
        //Employement
        this.addEmployement = this.page.getByText('Add employment');
       

    }

    async UploadResume() {
        await this.clickOnUploadResume.click();
    }

    async updateResumeHeadline(newHeadline) {
        await this.resumeHeadline.waitFor({ state: 'visible' });    
        await this.editResumeHeadline.click();
        await this.clickOnEditResumeHeadline.waitFor({ state: 'visible' });
        await this.clickOnEditResumeHeadline.fill(newHeadline);
        await this.clickOnSaveProfile.waitFor({ state: 'visible' });
        await this.clickOnSaveProfile.click();
        await this.profileUpdatedLayer.waitFor({ state: 'visible' });
        await this.closeProfileUpdatedLayer.click();
        await this.profileUpdatedLayer.waitFor({ state: 'hidden' });
        await this.profileOverlay.waitFor({ state: 'hidden' });
    }
    async updateKeySkills(newSkills) {
        await this.profileUpdatedLayer.waitFor({ state: 'hidden' });
        await this.profileOverlay.waitFor({ state: 'hidden' });
        await this.keySkills.waitFor({ state: 'visible' });
        await this.keySkills.click();
        await this.addSkill.waitFor({ state: 'visible' });
        for (const skill of newSkills) {
            console.log(`Entering skill: ${skill}`);
            await this.addSkill.fill('');
            await this.addSkill.pressSequentially(skill, { delay: 100 });

            const suggestion = this.skillSuggestion.filter({ hasText: skill }).first();
            await suggestion.waitFor({ state: 'visible', timeout: 10000});
            await suggestion.click();
            // wait for 1 second to allow the skill to be added before moving to the next skill
            await this.page.waitForTimeout(1000);
        }
        await this.saveKeyskills.waitFor({ state: 'visible'});
        await this.saveKeyskills.click();
    }

    async updateEmployement(){
        await this.addEmployement.waitFor({ state: 'visible' });
        await this.addEmployement.click();

    }
}