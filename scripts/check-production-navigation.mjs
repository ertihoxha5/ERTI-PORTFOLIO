import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
let documents=0;const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',request=>{if(request.isNavigationRequest()&&request.frame()===page.mainFrame())documents++;});
await page.goto('http://localhost:3115',{waitUntil:'networkidle'});
const results=[];
for(const route of ['about','projects','experience','blog','']){
 const link=page.getByRole('navigation',{name:'Primary navigation',exact:true}).locator(`a[href="/${route}"]`);
 await link.hover();await page.waitForTimeout(400);
 const start=performance.now();await link.click();await page.waitForURL('http://localhost:3115/'+route);await page.locator('h1').waitFor({state:'visible'});
 results.push({route:'/'+route,milliseconds:Math.round(performance.now()-start)});
}
assert.equal(documents,1,'Navigation should stay client-side');assert.deepEqual(errors,[]);
console.log(JSON.stringify({productionNavigation:results,fullDocumentLoads:documents,browserErrors:errors},null,2));
await page.locator('.project-archive').scrollIntoViewIfNeeded();await page.waitForTimeout(350);await page.locator('.project-archive').screenshot({path:'docs/folder-final-desktop.png'});
await page.setViewportSize({width:390,height:844});await page.locator('.project-archive').scrollIntoViewIfNeeded();await page.waitForTimeout(300);await page.locator('.project-archive').screenshot({path:'docs/folder-final-mobile.png'});
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
await browser.close();
