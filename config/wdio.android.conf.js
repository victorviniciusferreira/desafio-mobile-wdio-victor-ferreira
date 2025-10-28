const { config } = require('./wdio.shared.conf.js');
const path = require('path');

config.port = 4723;
config.hostname = 'localhost';

config.specs = [
    path.join(__dirname, '..', 'test', 'specs', '**', '*.js')
];

config.capabilities = [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:app': path.join(process.cwd(), 'apps', 'android', 'app-debug.apk'),
    'appium:autoGrantPermissions': true,
    'appium:noReset': false,  
    'appium:fullReset': false
}];

config.services = [];

config.before = async () => {
    browser.isAndroid = true;
    browser.isIOS = false;
    console.log('🤖 Android environment ready');
};


config.beforeSession = async () => {
    console.log('🔄 Resetando app para estado inicial...');
};

exports.config = config;
