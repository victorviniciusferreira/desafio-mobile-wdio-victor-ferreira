const BasePage = require('./BasePage');

class SwipePage extends BasePage {
    get cardsContainer() { return $('~Swipe-screen'); }
    
    async swipeLeft() {
        const { width, height } = await browser.getWindowSize();
        const centerY = Math.round(height / 2);
        
       
        await browser.execute('mobile: swipeGesture', {
            left: Math.round(width * 0.15),
            top: centerY - 100,
            width: Math.round(width * 0.70),
            height: 200,
            direction: 'right',  
            percent: 0.75
        });
    }
    
    async swipeRight() {
        const { width, height } = await browser.getWindowSize();
        const centerY = Math.round(height / 2);
        
       
        await browser.execute('mobile: swipeGesture', {
            left: Math.round(width * 0.15),
            top: centerY - 100,
            width: Math.round(width * 0.70),
            height: 200,
            direction: 'left', 
            percent: 0.75
        });
    }
}

module.exports = new SwipePage();
