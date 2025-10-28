const allure = require('@wdio/allure-reporter').default;
const path = require('path');
const fs = require('fs');

exports.config = {
    runner: 'local',
    
    specs: [
        path.join(process.cwd(), 'test', 'specs', '**', '*.js')
    ],
    
    maxInstances: 1,
    framework: 'mocha',
    logLevel: 'info',
    
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: false,
            disableWebdriverScreenshotsReporting: false
        }]
    ],
    
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    
    before: async function () {
        await browser.setTimeout({
            implicit: 5000,
            pageLoad: 10000
        });
    },
    
   
    beforeTest: async function (test) {
        await allure.addFeature(test.parent);
        await allure.addStory(test.title);
        console.log(`\n🧪 Starting test: ${test.title}`);
        
       
        try {
            const screenshot = await browser.takeScreenshot();
            await allure.addAttachment(
                '📸 Screenshot Inicial',
                Buffer.from(screenshot, 'base64'),
                'image/png'
            );
        } catch (e) {
            console.log('⚠️ Não foi possível tirar screenshot inicial');
        }
    },
    
 
    afterTest: async function(test, context, { passed }) {
        const testName = test.title.replace(/\s+/g, '_').substring(0, 50);
        const timestamp = new Date().toISOString().replace(/:/g, '-').split('.')[0];
        const status = passed ? 'PASSED' : 'FAILED';
        
        try {
            
            const screenshot = await browser.takeScreenshot();
            
            if (!passed) {
                await allure.addAttachment(
                    '❌ Screenshot ao Falhar',
                    Buffer.from(screenshot, 'base64'),
                    'image/png'
                );
                console.log(`❌ Test FAILED: ${test.title}`);
            } else {
                await allure.addAttachment(
                    '✅ Screenshot Final',
                    Buffer.from(screenshot, 'base64'),
                    'image/png'
                );
                console.log(`✅ Test PASSED: ${test.title}`);
            }
            
            
            const screenshotDir = path.join(process.cwd(), 'screenshots');
            
            if (!fs.existsSync(screenshotDir)) {
                fs.mkdirSync(screenshotDir, { recursive: true });
            }
            
            const filename = `${testName}_${status}_${timestamp}.png`;
            const filepath = path.join(screenshotDir, filename);
            
            fs.writeFileSync(filepath, screenshot, 'base64');
            console.log(`📸 Screenshot salvo: ${filepath}`);
            
        } catch (e) {
            console.log('⚠️ Erro ao tirar screenshot:', e.message);
        }
    }
};
