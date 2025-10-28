const BasePage = require('./BasePage');

class WebViewPage extends BasePage {
    
    get toggleButton() { 
        return $('~toggle'); 
    }
    
    get toggleButtonAlt() {
        return $('android=new UiSelector().resourceId("toggle")');
    }
    
    async clickToggleButton() {
        try {
            
            if (await this.toggleButton.isDisplayed()) {
                await this.toggleButton.click();
                return true;
            }
        } catch (e) {
            console.log('Primeira tentativa falhou, tentando alternativa...');
        }
        
        try {
            
            if (await this.toggleButtonAlt.isDisplayed()) {
                await this.toggleButtonAlt.click();
                return true;
            }
        } catch (e) {
            console.log('Segunda tentativa falhou');
        }
        
        return false;
    }
    
    async scrollDown() {
        const { width, height } = await browser.getWindowSize();
        
       
        await browser.execute('mobile: swipeGesture', {
            left: Math.round(width / 2),
            top: Math.round(height * 0.7),
            width: 0,
            height: Math.round(height * 0.4) * -1,
            direction: 'up',
            percent: 0.5
        });
    }
}

module.exports = new WebViewPage();
