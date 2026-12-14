const {chromium} = require('@playwright/test')
class BasePage{

constructor(page){
    this.page = page;
}
//1. to open chrome Browser
async launchBrowser(){

    const browser = await chromium.launch({headless:false});
    const context = await browser.newContext();//separate browser
    const page = await context.newPage();/// denotes new tab
}

//2. to Close Browser
async closeBrowser(){
    await this.page.close();
}

//3. URL Launch
async launchURL(url){
    await this.page.goto(url);
}

//4. Fill Text Box
async fillInputBox(element, inputValue) {
await this.page.locator(element).fill(inputValue);
}

//5. Click Button
async click(element){
    await this.page.locator(element).click();
}

//6. to get the title
async getTitle(){
    await this.page.title();
    console.log(title);
    return title;
}

//7. to get Current URL
async getCurrentUrl(){
    await this.page.url();
    console.log(url);
    return url;
}

//8. to get page text
async getText(element){
    let text = await this.page.locator(element).textContent()
    console.log(text);
    return text;
}
//9. double click
async dblclickAction(element){
    await this.page.locator(locator).dblClick()
}

//10. mouse hover Action
async mouseHoverAction(element){
    await this.page.locator(element).dblClick()
}
//11. right Click
async rightClickButton(element){
    await this.page.locator(element).click({button: 'right'})
}
//12. Drag and Drop Click
async rightClickButton(srcElement, destinElement){
    await source.drag_to(target);
}

//Keyboard Action ---
async keyBoardPress(key, control){
    await this.page.keyboard.press(key);
}

//Element Visibilty check
async elementIsVisible(element){
    await this.page(element).isVisible();
}
//Element Display
async elementIsDisplayed(element){
    await this.page(element).isDisplayed();
}
async elementIsEnabled(element){
    await this.page(element).isEnabled();
}
//Alert -- accept
async acceptAlert(){
  this.page.on('dialog', async dialog=>{
    await dialog.accept();
  })
}
//Alert --- Dismiss
async dismissAlert(){
  this.page.on('dialog', async dialog=>{
    await dialog.dismiss();
  })
}
}
module.exports = BasePage();