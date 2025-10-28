const BasePage = require('./BasePage');

class FormsPage extends BasePage {
    get textInput() { return $('~text-input'); }
    get switchElement() { return $('~switch'); }
    get dropdown() { return $('~Dropdown'); }
    get activeButton() { return $('~button-Active'); }
    
   
    get alertOkButton() { 
        return $('android=new UiSelector().text("OK")');
    }
    
    async fillTextInput(text) {
        await this.setText(this.textInput, text);
        try {
            await browser.hideKeyboard();
        } catch (e) {
            
        }
    }
    
    async toggleSwitch() {
        await this.clickElement(this.switchElement);
    }
    
    async clickActiveButton() {
        await this.clickElement(this.activeButton);
    }
    
    
    async clickAlertOk() {
        await this.clickElement(this.alertOkButton);
    }
    
   
    async isAlertDisplayed() {
        return await this.isElementDisplayed(this.alertOkButton);
    }
}

module.exports = new FormsPage();
