const { expect } = require('chai');
const HomePage = require('../pageobjects/HomePage');
const FormsPage = require('../pageobjects/FormsPage');
const Utils = require('../helpers/Utils');

describe('Forms Screen Tests', () => {
    beforeEach(async () => {
        Utils.logInfo('Navegando para Forms');
        await HomePage.goToForms();
        await Utils.wait(1000);
    });
    
    it('should fill text input field', async () => {
        Utils.logStep('Preencher campo de texto');
        
        const testText = 'Teste de Automação Mobile';
        await FormsPage.fillTextInput(testText);
        await Utils.wait(1000);
        
        Utils.logInfo(`Campo preenchido com: ${testText}`);
    });
    
    it('should toggle switch element', async () => {
        Utils.logStep('Alternar switch');
        
        await FormsPage.toggleSwitch();
        await Utils.wait(500);
        
        Utils.logInfo('Switch alternado com sucesso');
    });
    
    it('should click active button and dismiss alert', async () => {
        Utils.logStep('Clicar no botão ativo');
        
        await FormsPage.clickActiveButton();
        await Utils.wait(1000);
        
        Utils.logStep('Verificar se alert apareceu');
        const isAlertDisplayed = await FormsPage.isAlertDisplayed();
        expect(isAlertDisplayed).to.be.true;
        
        Utils.logStep('Clicar em OK do alert');
        await FormsPage.clickAlertOk();
        await Utils.wait(500);
        
        Utils.logInfo('Alert dismissado com sucesso');
    });
    
    it('should perform complete form flow', async () => {
        Utils.logStep('Realizar fluxo completo do formulário');
        
        await FormsPage.fillTextInput('Automação Completa');
        await Utils.wait(500);
        
        await FormsPage.toggleSwitch();
        await Utils.wait(500);
        
        await FormsPage.clickActiveButton();
        await Utils.wait(1000);
        
        
        Utils.logStep('Fechar alert');
        await FormsPage.clickAlertOk();
        await Utils.wait(500);
        
        Utils.logInfo('Fluxo completo do formulário executado');
    });
});
