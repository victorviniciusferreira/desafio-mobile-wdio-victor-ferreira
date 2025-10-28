const { expect } = require('chai');
const HomePage = require('../pageobjects/HomePage');
const LoginPage = require('../pageobjects/LoginPage');
const Utils = require('../helpers/Utils');

describe('Login Screen Tests', () => {
    beforeEach(async () => {
        Utils.logInfo('Navegando para Login');
        await HomePage.goToLogin();
        await Utils.wait(1000);
    });
    
    it('should display login screen with all elements', async () => {
        Utils.logStep('Verificar elementos da tela de login');
        
        const isLoginDisplayed = await LoginPage.isLoginScreenDisplayed();
        expect(isLoginDisplayed).to.be.true;
        
        const isEmailDisplayed = await LoginPage.isElementDisplayed(LoginPage.emailInput);
        const isPasswordDisplayed = await LoginPage.isElementDisplayed(LoginPage.passwordInput);
        
        expect(isEmailDisplayed, 'Email field deve estar visível').to.be.true;
        expect(isPasswordDisplayed, 'Password field deve estar visível').to.be.true;
        
        Utils.logInfo('Todos os elementos estão visíveis');
    });
    
    it('should fill email field', async () => {
        Utils.logStep('Preencher campo de email');
        
        const testEmail = Utils.generateRandomEmail();
        await LoginPage.emailInput.setValue(testEmail);
        await Utils.wait(500);
        
        Utils.logInfo(`Email preenchido: ${testEmail}`);
    });
    
    it('should fill password field', async () => {
        Utils.logStep('Preencher campo de senha');
        
        await LoginPage.passwordInput.setValue('SenhaSecreta123');
        await Utils.wait(500);
        
        Utils.logInfo('Senha preenchida');
    });
    
    it('should perform complete login flow', async () => {
        Utils.logStep('Realizar login completo');
        
        const email = Utils.generateRandomEmail();
        const password = 'TestPassword123!';
        
        await LoginPage.login(email, password);
        await Utils.wait(2000);
        
        Utils.logInfo('Login realizado com sucesso');
    });
});
