const { expect } = require('chai');
const HomePage = require('../pageobjects/HomePage');
const SwipePage = require('../pageobjects/SwipePage');
const Utils = require('../helpers/Utils');

describe('Swipe Screen Tests', () => {
    beforeEach(async () => {
        Utils.logInfo('Indo para tela de Swipe');
        await HomePage.goToSwipe();
        await Utils.wait(2000);
    });
    
    it('should swipe left 4 times on carousel', async () => {
        Utils.logStep('Fazendo 4 swipes para esquerda');
        
        const { width, height } = await browser.getWindowSize();
        
        for (let i = 1; i <= 4; i++) {
            await browser.execute('mobile: swipeGesture', {
                left: Math.round(width * 0.2),
                top: Math.round(height * 0.5),
                width: Math.round(width * 0.6),
                height: Math.round(height * 0.2),
                direction: 'left',
                percent: 0.75,
                speed: 1000
            });
            await Utils.wait(1000);
            Utils.logInfo(`Swipe left ${i}/4 ✓`);
        }
        
        Utils.logInfo('4 swipes left completados!');
    });
    
    it('should swipe right 4 times on carousel', async () => {
        Utils.logStep('Fazendo 4 swipes para direita');
        
        const { width, height } = await browser.getWindowSize();
        
        for (let i = 1; i <= 4; i++) {
            await browser.execute('mobile: swipeGesture', {
                left: Math.round(width * 0.2),
                top: Math.round(height * 0.5),
                width: Math.round(width * 0.6),
                height: Math.round(height * 0.2),
                direction: 'right',
                percent: 0.75,
                speed: 1000
            });
            await Utils.wait(1000);
            Utils.logInfo(`Swipe right ${i}/4 ✓`);
        }
        
        Utils.logInfo('4 swipes right completados!');
    });
    
    it('should navigate carousel both ways 4 times each', async () => {
        Utils.logStep('Navegando no carousel 4x cada lado');
        
        const { width, height } = await browser.getWindowSize();
        
        
        Utils.logInfo('Iniciando swipes LEFT...');
        for (let i = 1; i <= 4; i++) {
            await browser.execute('mobile: swipeGesture', {
                left: Math.round(width * 0.2),
                top: Math.round(height * 0.5),
                width: Math.round(width * 0.6),
                height: Math.round(height * 0.2),
                direction: 'left',
                percent: 0.75,
                speed: 1000
            });
            await Utils.wait(1000);
            Utils.logInfo(`Swipe left ${i}/4 ✓`);
        }
        
        await Utils.wait(2000); 
        
        
        Utils.logInfo('Iniciando swipes RIGHT...');
        for (let i = 1; i <= 4; i++) {
            await browser.execute('mobile: swipeGesture', {
                left: Math.round(width * 0.2),
                top: Math.round(height * 0.5),
                width: Math.round(width * 0.6),
                height: Math.round(height * 0.2),
                direction: 'right',
                percent: 0.75,
                speed: 1000
            });
            await Utils.wait(1000);
            Utils.logInfo(`Swipe right ${i}/4 ✓`);
        }
        
        Utils.logInfo('Navegação completa! 4 swipes LEFT + 4 swipes RIGHT! 🎉');
    });
});
