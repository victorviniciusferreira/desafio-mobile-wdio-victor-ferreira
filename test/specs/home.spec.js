const { expect } = require('chai');
const HomePage = require('../pageobjects/HomePage');
const Utils = require('../helpers/Utils');

describe('Home Screen Tests', () => {
    it('should display home screen with WEBDRIVER title', async () => {
        Utils.logStep('Verificar título da home screen');
        
        const isDisplayed = await HomePage.isHomeScreenDisplayed();
        expect(isDisplayed).to.be.true;
        
        Utils.logInfo('Home screen exibida corretamente');
    });
    
    it('should navigate to WebView tab', async () => {
        Utils.logStep('Navegar para WebView');
        
        await HomePage.goToWebView();
        await Utils.wait(1000);
        
        Utils.logInfo('Navegação para WebView bem-sucedida');
    });
    
    it('should navigate to Login tab', async () => {
        Utils.logStep('Navegar para Login');
        
        await HomePage.goToLogin();
        await Utils.wait(1000);
        
        Utils.logInfo('Navegação para Login bem-sucedida');
    });
    
    it('should navigate to Forms tab', async () => {
        Utils.logStep('Navegar para Forms');
        
        await HomePage.goToForms();
        await Utils.wait(1000);
        
        Utils.logInfo('Navegação para Forms bem-sucedida');
    });
    
    it('should navigate to Swipe tab', async () => {
        Utils.logStep('Navegar para Swipe');
        
        await HomePage.goToSwipe();
        await Utils.wait(1000);
        
        Utils.logInfo('Navegação para Swipe bem-sucedida');
    });
    
    it('should navigate to Drag tab', async () => {
        Utils.logStep('Navegar para Drag');
        
        await HomePage.goToDrag();
        await Utils.wait(1000);
        
        Utils.logInfo('Navegação para Drag bem-sucedida');
    });
});
