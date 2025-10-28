const BasePage = require('./BasePage');

class HomePage extends BasePage {
    get homeTitle() {
        return browser.isAndroid 
            ? $('android=new UiSelector().text("WEBDRIVER")')
            : $('~WEBDRIVER');
    }
    
    get webViewTab() { return $('~Webview'); }
    get loginTab() { return $('~Login'); }
    get formsTab() { return $('~Forms'); }
    get swipeTab() { return $('~Swipe'); }
    get dragTab() { return $('~Drag'); }
    
    async goToWebView() {
        await this.clickElement(this.webViewTab);
    }
    
    async goToLogin() {
        await this.clickElement(this.loginTab);
    }
    
    async goToForms() {
        await this.clickElement(this.formsTab);
    }
    
    async goToSwipe() {
        await this.clickElement(this.swipeTab);
    }
    
    async goToDrag() {
        await this.clickElement(this.dragTab);
    }
    
    async isHomeScreenDisplayed() {
        return await this.isElementDisplayed(this.homeTitle);
    }
}

module.exports = new HomePage();
