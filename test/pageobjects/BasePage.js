class BasePage {
    async clickElement(element) {
        await element.waitForDisplayed({ timeout: 10000 });
        await element.click();
    }
    
    async setText(element, text) {
        await element.waitForDisplayed({ timeout: 10000 });
        await element.setValue(text);
    }
    
    async isElementDisplayed(element) {
        try {
            return await element.isDisplayed();
        } catch (error) {
            return false;
        }
    }
}

module.exports = BasePage;
