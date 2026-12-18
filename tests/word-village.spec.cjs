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
  test('all 10 NPC greetings lead to the existing vocabulary setup',async()=>{
   const browser=await (d.browserName==='webkit'?webkit:chromium).launch();
   const context=await browser.newContext({viewport:d.viewport,isMobile:!!d.isMobile,hasTouch:!!d.hasTouch});
   const page=await context.newPage();const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8765/word-village/index.html?embed=1',{waitUntil:'domcontentloaded'});
   for(let i=0;i<10;i++){
    if(i>0)await page.locator('[data-view="village"]').first().click();
    await page.locator('#mapPins .cafe-label').nth(i).click();
    await expect(page.locator('#studyBody .npc-hello')).toBeVisible();
    await expect.poll(async()=>page.locator('#studyBody img.npc-art').evaluate(img=>img.complete&&img.naturalWidth>0),{timeout:15000}).toBe(true);
    await expect(page.locator('#studyBody .npc-speech .npc-en')).toContainText('Piki');
    await page.locator('#studyBody [data-npc-reply]').first().click();
    await expect(page.locator('#studyBody .npc-reply')).toBeVisible();
    await page.locator('#npcStartWords').click();
    await expect(page.locator('#studyBody #count')).toHaveCount(0);
    await expect(page.locator('#studyBody')).toContainText('오늘의 학습');
   }
   await page.locator('[data-view="village"]').first().click();
   await page.locator('#mapPins .cafe-label').first().click();
   await expect(page.locator('#studyBody .npc-speech .npc-en')).toContainText('Welcome back');
   expect(errors).toEqual([]);
   await browser.close();
  });

  test('map survives damaged existing SPEAKY save',async()=>{
   const browser=await (d.browserName==='webkit'?webkit:chromium).launch();
   const context=await browser.newContext({viewport:d.viewport,isMobile:!!d.isMobile,hasTouch:!!d.hasTouch});
   await context.addInitScript(()=>{localStorage.setItem('speaky12_v1','{invalid saved JSON');});
   const page=await context.newPage();
   await page.goto('http://127.0.0.1:8765/word-village/index.html?embed=1',{waitUntil:'domcontentloaded'});
   await expect(page.locator('#mapPins .cafe-label')).toHaveCount(10);
   const piki=page.locator('#mapPiki');
   await expect(piki).toHaveCSS('left',/px/);
   const x=await piki.evaluate(el=>el.style.left);
   await page.locator('[data-move="right"]').dispatchEvent('pointerdown',{pointerId:1});
   await page.waitForTimeout(250);
   await page.locator('[data-move="right"]').dispatchEvent('pointerup',{pointerId:1});
   expect(await piki.evaluate(el=>el.style.left)).not.toBe(x);
   await page.locator('#mapPins .cafe-label').first().click();
   await expect(page.locator('#study')).toBeVisible();
   await browser.close();
  });

  test('embedded SPEAKY home shows labels and movable Piki',async()=>{
   const browser=await (d.browserName==='webkit'?webkit:chromium).launch();
   const context=await browser.newContext({viewport:d.viewport,isMobile:!!d.isMobile,hasTouch:!!d.hasTouch});
   const page=await context.newPage();
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'domcontentloaded'});
   await page.locator('[data-page="village"]').first().click();
   const frame=page.frameLocator('#villageFrame');
   await expect(frame.locator('#mapPins .cafe-label')).toHaveCount(10);
   const labels=await frame.locator('#mapPins .cafe-label').first().evaluate(el=>{const r=el.getBoundingClientRect(),p=el.closest('#mapViewport').getBoundingClientRect(),c=getComputedStyle(el);return {visible:r.width>10&&r.height>10&&r.left>=p.left-10&&r.top>=p.top-10,display:c.display,opacity:c.opacity}});
   expect(labels.visible).toBe(true);
   const token=frame.locator('#mapPiki');
   await expect(token).toBeVisible();
   const before=await token.evaluate(el=>el.style.left);
   await frame.locator('[data-move="right"]').dispatchEvent('pointerdown',{pointerId:1});
   await page.waitForTimeout(250);
   await frame.locator('[data-move="right"]').dispatchEvent('pointerup',{pointerId:1});
   expect(await token.evaluate(el=>el.style.left)).not.toBe(before);
   await frame.locator('#mapPins .cafe-label').first().click();
   await expect(frame.locator('#study')).toBeVisible();
   await expect(frame.locator('#studyBody .npc-hello')).toBeVisible();
   await expect.poll(async()=>frame.locator('#studyBody img.npc-art').evaluate(img=>img.complete&&img.naturalWidth>0),{timeout:15000}).toBe(true);
   expect(errors).toEqual([]);
   await browser.close();
  });

  
  test('map, 10 cafe labels, walking, and cafe entry',async()=>{
   const browser=await (d.browserName==='webkit'?webkit:chromium).launch();
   const context=await browser.newContext({viewport:d.viewport,isMobile:!!d.isMobile,hasTouch:!!d.hasTouch});
   const page=await context.newPage();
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
   expect(errors).toEqual([]);
   await browser.close();
  });
 });
}
