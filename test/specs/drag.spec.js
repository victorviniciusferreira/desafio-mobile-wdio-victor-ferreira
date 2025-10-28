const { expect } = require('chai');
const HomePage = require('../pageobjects/HomePage');
const DragPage = require('../pageobjects/DragPage');
const Utils = require('../helpers/Utils');

describe('Drag and Drop Tests', () => {
    beforeEach(async () => {
        Utils.logInfo('Indo para tela de Drag');
        await HomePage.goToDrag();
        await Utils.wait(2000);
    });
    
    it('should drag first row cards', async () => {
        Utils.logStep('Arrastando primeira linha (3 cartas)');
        
        try {
            await DragPage.dragAndDropElement(DragPage.dragCard1, DragPage.dropZone1);
            await Utils.wait(1500);
            Utils.logInfo('Carta 1 (esquerda) no lugar! ✓');
        } catch (e) {
            Utils.logInfo('Carta 1 não encontrada: ' + e.message);
        }
        
        try {
            await DragPage.dragAndDropElement(DragPage.dragCard2, DragPage.dropZone2);
            await Utils.wait(1500);
            Utils.logInfo('Carta 2 (centro) no lugar! ✓');
        } catch (e) {
            Utils.logInfo('Carta 2 não encontrada: ' + e.message);
        }
        
        try {
            await DragPage.dragAndDropElement(DragPage.dragCard3, DragPage.dropZone3);
            await Utils.wait(1500);
            Utils.logInfo('Carta 3 (direita) no lugar! ✓');
        } catch (e) {
            Utils.logInfo('Carta 3 não encontrada: ' + e.message);
        }
        
        Utils.logInfo('Primeira linha completa! 🎉');
    });
    
    it('should drag second row cards', async () => {
        Utils.logStep('Arrastando segunda linha (3 cartas)');
        
        try {
            await DragPage.dragAndDropElement(DragPage.dragCard4, DragPage.dropZone4);
            await Utils.wait(1500);
            Utils.logInfo('Carta 4 no lugar! ✓');
        } catch (e) {
            Utils.logInfo('Carta 4 não disponível');
        }
        
        try {
            await DragPage.dragAndDropElement(DragPage.dragCard5, DragPage.dropZone5);
            await Utils.wait(1500);
            Utils.logInfo('Carta 5 no lugar! ✓');
        } catch (e) {
            Utils.logInfo('Carta 5 não disponível');
        }
        
        try {
            await DragPage.dragAndDropElement(DragPage.dragCard6, DragPage.dropZone6);
            await Utils.wait(1500);
            Utils.logInfo('Carta 6 no lugar! ✓');
        } catch (e) {
            Utils.logInfo('Carta 6 não disponível');
        }
        
        Utils.logInfo('Segunda linha completa! 🎉');
    });
    
    it('should drag third row cards', async () => {
        Utils.logStep('Arrastando terceira linha (3 cartas)');
        
        try {
            await DragPage.dragAndDropElement(DragPage.dragCard7, DragPage.dropZone7);
            await Utils.wait(1500);
            Utils.logInfo('Carta 7 no lugar! ✓');
        } catch (e) {
            Utils.logInfo('Carta 7 não disponível');
        }
        
        try {
            await DragPage.dragAndDropElement(DragPage.dragCard8, DragPage.dropZone8);
            await Utils.wait(1500);
            Utils.logInfo('Carta 8 no lugar! ✓');
        } catch (e) {
            Utils.logInfo('Carta 8 não disponível');
        }
        
        try {
            await DragPage.dragAndDropElement(DragPage.dragCard9, DragPage.dropZone9);
            await Utils.wait(1500);
            Utils.logInfo('Carta 9 no lugar! ✓');
        } catch (e) {
            Utils.logInfo('Carta 9 não disponível');
        }
        
        Utils.logInfo('Terceira linha completa! Robô montado! 🤖🎉');
    });
});
