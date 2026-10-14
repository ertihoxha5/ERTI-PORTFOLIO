import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto('https://www.agilyti.ai/home',{waitUntil:'domcontentloaded',timeout:30000});await page.screenshot({path:'docs/agilyti-reference.png'});
}catch(e){console.log('Reference screenshot:',e.message.slice(0,100));}
await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
await page.locator('.project-archive').scrollIntoViewIfNeeded();await page.waitForTimeout(800);
await page.locator('.project-archive').screenshot({path:'docs/folder-carousel-desktop.png'});
for(let i=0;i<4;i++){
 await page.locator('.project-folder.is-current').click();assert.equal(await page.locator('.project-file-dialog').evaluate(e=>e.open),true);
 await page.getByRole('button',{name:'technology.json'}).click();assert.ok(await page.locator('.file-tech span').count()>0);
 await page.getByRole('button',{name:'features.md'}).click();await page.keyboard.press('Escape');
 assert.equal(await page.locator('.project-file-dialog').evaluate(e=>e.open),false);
 assert.equal(await page.locator('.project-folder.is-current').evaluate(e=>e===document.activeElement),true);
 await page.getByRole('button',{name:'Next project folder'}).click();await page.waitForTimeout(700);
}
await page.locator('.project-folder.is-current').click();await page.locator('.project-file-dialog').screenshot({path:'docs/project-files-desktop.png'});await page.keyboard.press('Escape');
await page.setViewportSize({width:390,height:844});await page.locator('.project-archive').scrollIntoViewIfNeeded();await page.waitForTimeout(300);await page.locator('.project-archive').screenshot({path:'docs/folder-carousel-mobile.png'});
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
await page.locator('.project-folder.is-current').click();await page.locator('.project-file-dialog').screenshot({path:'docs/project-files-mobile.png'});await page.keyboard.press('Escape');
await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.skill-track').evaluate(e=>getComputedStyle(e).animationName),'none');
assert.deepEqual(errors,[]);console.log('PASS: four folder previews, file tabs, Escape/focus return, mobile overflow, reduced motion, browser errors.');
await browser.close();
