class Utils {
    static generateRandomEmail() {
        return `test${Date.now()}@example.com`;
    }
    
    static async wait(ms) {
        await browser.pause(ms);
    }
    
    static logStep(message) {
        console.log(`🔹 ${message}`);
    }
    
    
    static logInfo(message) {
        console.log(`ℹ️  ${message}`);
    }
}

module.exports = Utils;
