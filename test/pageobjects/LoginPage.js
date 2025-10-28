const BasePage = require('./BasePage');

class LoginPage extends BasePage {
    get emailInput() { return $('~input-email'); }
    get passwordInput() { return $('~input-password'); }
    get loginButton() { return $('~button-LOGIN'); }
    
    async login(email, password) {
        await this.setText(this.emailInput, email);
        await this.setText(this.passwordInput, password);
        await this.clickElement(this.loginButton);
    }
    
    async isLoginScreenDisplayed() {
        return await this.isElementDisplayed(this.loginButton);
    }
}

module.exports = new LoginPage();
