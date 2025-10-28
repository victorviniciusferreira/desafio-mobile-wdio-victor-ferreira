const { config } = require('./wdio.shared.conf.js');
const path = require('path');

config.capabilities = [{
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': 'iPhone 15',
    'appium:platformVersion': '17.0',
    'appium:app': path.join(process.cwd(), 'apps', 'ios', 'app.app'),
    'appium:autoAcceptAlerts': true,
    'appium:noReset': false,
    'appium:fullReset': false
}];

config.port = 4723;

exports.config = config;
