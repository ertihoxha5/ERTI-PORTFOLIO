import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser = await chromium.launch({channel:'chrome',headless:true});
const page = await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];
page.on('pageerror', e=>errors.push(e.message));
await page.goto('http://localhost:3112', {waitUntil:'networkidle'});
await page.locator('.contact-cta').scrollIntoViewIfNeeded();
await page.waitForTimeout(1000);
await page.locator('.contact-cta').screenshot({path:'docs/contact-orbit-desktop.png'});
assert.equal(await page.locator('.cta-wire-spin').evaluate(e=>getComputedStyle(e).animationName),'orbital-spin');
assert.equal(await page.locator('a[href="/projects/me-luge"]').count(),0);
for (const width of [390,768,1440]) {
 await page.setViewportSize({width,height:900});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), 'no overflow at '+width);
}
await page.setViewportSize({width:390,height:844});
await page.locator('.contact-cta').screenshot({path:'docs/contact-orbit-mobile.png'});
await page.emulateMedia({reducedMotion:'reduce'});
assert.equal(await page.locator('.cta-wire-spin').evaluate(e=>getComputedStyle(e).animationName),'none');
await page.locator('.contact-cta .button').click();
await page.waitForURL('**/contact');
assert.equal((await page.goto('http://localhost:3112/projects/me-luge')).status(),404);
assert.deepEqual(errors,[]);
console.log('Passed: responsive widths, orbital animation, reduced motion, contact link, removed project 404, no browser errors.');
await browser.close();
