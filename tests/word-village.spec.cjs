const { test, expect, chromium, webkit } = require('@playwright/test');
const devices=[
 {name:'desktop',viewport:{width:1440,height:900},browserName:'chromium'},
 {name:'chromebook',viewport:{width:1366,height:768},browserName:'chromium'},
 {name:'tablet',viewport:{width:820,height:1180},browserName:'chromium'},
 {name:'android-mobile',viewport:{width:390,height:844},browserName:'chromium',isMobile:true,hasTouch:true},
 {name:'iphone-safari',viewport:{width:390,height:844},browserName:'webkit',isMobile:true,hasTouch:true}
];
for(const d of devices){
 test.describe(d.name,()=>{
  
  test('map, 10 cafe labels, walking, and cafe entry',async()=>{\n   const browser=await (d.browserName==='webkit'?webkit:chromium).launch();\n   const context=await browser.newContext({viewport:d.viewport,isMobile:!!d.isMobile,hasTouch:!!d.hasTouch});\n   const page=await context.newPage();
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8765/word-village/index.html?embed=1',{waitUntil:'domcontentloaded'});
   await expect(page.locator('#mapViewport')).toBeVisible();
   await expect(page.locator('#mapPins .cafe-label')).toHaveCount(10);
   await expect(page.locator('#mapPins .cafe-label').first()).toBeVisible();
   const token=page.locator('#mapPiki');
   await expect(token).toBeVisible();
   const before=await token.evaluate(el=>({x:el.style.left,y:el.style.top}));
   await page.locator('[data-move="right"]').dispatchEvent('pointerdown',{pointerId:1});
   await page.waitForTimeout(350);
   await page.locator('[data-move="right"]').dispatchEvent('pointerup',{pointerId:1});
   const after=await token.evaluate(el=>({x:el.style.left,y:el.style.top}));
   expect(after).not.toEqual(before);
   await page.locator('#mapPins .cafe-label').first().click();
   await expect(page.locator('#study')).toBeVisible();
   await expect(page.locator('#studyCafe')).not.toBeEmpty();
   expect(errors).toEqual([]);\n   await browser.close();
  });
 });
}
