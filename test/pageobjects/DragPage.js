const BasePage = require('./BasePage');

class DragPage extends BasePage {
    
    get dragCard1() { return $('~drag-l1'); }  
    get dragCard2() { return $('~drag-c1'); }  
    get dragCard3() { return $('~drag-r1'); }  
    
   
    get dragCard4() { return $('~drag-l2'); }  
    get dragCard5() { return $('~drag-c2'); }  
    get dragCard6() { return $('~drag-r2'); }  
    
    
    get dragCard7() { return $('~drag-l3'); } 
    get dragCard8() { return $('~drag-c3'); }  
    get dragCard9() { return $('~drag-r3'); }  
    
    
    get dropZone1() { return $('~drop-l1'); }
    get dropZone2() { return $('~drop-c1'); }
    get dropZone3() { return $('~drop-r1'); }
    get dropZone4() { return $('~drop-l2'); }
    get dropZone5() { return $('~drop-c2'); }
    get dropZone6() { return $('~drop-r2'); }
    get dropZone7() { return $('~drop-l3'); }
    get dropZone8() { return $('~drop-c3'); }
    get dropZone9() { return $('~drop-r3'); }
    
    async dragAndDropElement(fromElement, toElement) {
       
        const fromLocation = await fromElement.getLocation();
        const fromSize = await fromElement.getSize();
        const toLocation = await toElement.getLocation();
        const toSize = await toElement.getSize();
        
        
        const fromX = Math.round(fromLocation.x + (fromSize.width / 2));
        const fromY = Math.round(fromLocation.y + (fromSize.height / 2));
        const toX = Math.round(toLocation.x + (toSize.width / 2));
        const toY = Math.round(toLocation.y + (toSize.height / 2));
        
        console.log(`Arrastando de (${fromX}, ${fromY}) para (${toX}, ${toY})`);
        
       
        await browser.performActions([{
            type: 'pointer',
            id: 'finger1',
            parameters: { pointerType: 'touch' },
            actions: [
                { type: 'pointerMove', duration: 0, x: fromX, y: fromY },
                { type: 'pointerDown', button: 0 },
                { type: 'pause', duration: 500 },
                { type: 'pointerMove', duration: 1500, x: toX, y: toY },
                { type: 'pause', duration: 1000 },
                { type: 'pointerUp', button: 0 }
            ]
        }]);
        
        await browser.releaseActions();
    }
}

module.exports = new DragPage();
