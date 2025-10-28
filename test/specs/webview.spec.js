const { expect } = require('chai');
const HomePage = require('../pageobjects/HomePage');
const Utils = require('../helpers/Utils');

describe('WebView Tests', () => {
    beforeEach(async () => {
        Utils.logInfo('Navegando para Webview');
        await HomePage.goToWebView();
        await Utils.wait(2000);
    });
    
    it('should navigate to webview screen', async () => {
        Utils.logStep('Validando tela de WebView');
        
        await Utils.wait(1000);
        
        const activity = await browser.getCurrentActivity();
        expect(activity).to.exist;
        
        Utils.logInfo('Chegou na tela de WebView!');
    });
    
    it('should perform scroll gestures', async () => {
        Utils.logStep('Fazendo scrolls na tela');
        
        const { width, height } = await browser.getWindowSize();
        
        for (let i = 1; i <= 3; i++) {
            await browser.execute('mobile: swipeGesture', {
                left: 100,
                top: Math.round(height * 0.5),
                width: Math.round(width - 200),
                height: Math.round(height * 0.3),
                direction: 'up',
                percent: 0.75,
                speed: 2000
            });
            await Utils.wait(1500);
            Utils.logInfo(`Scroll ${i}/3 realizado`);
        }
        
        Utils.logInfo('Scrolls completados!');
    });
    
    it('should interact with webview area', async () => {
        Utils.logStep('Interagindo com área do WebView');
        
        const { width, height } = await browser.getWindowSize();
        
    
        await browser.execute('mobile: clickGesture', {
            x: Math.round(width / 2),
            y: Math.round(height / 2)
        });
        await Utils.wait(2000);
        Utils.logInfo('Clicou no centro da tela');
        
        await browser.execute('mobile: swipeGesture', {
            left: 100,
            top: Math.round(height * 0.6),
            width: Math.round(width - 200),
            height: Math.round(height * 0.25),
            direction: 'up',
            percent: 0.75,
            speed: 2500
        });
        await Utils.wait(1500);
        Utils.logInfo('Scroll realizado');
        
        Utils.logInfo('Interação concluída!');
    });
});
