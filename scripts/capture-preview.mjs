import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto("http://localhost:3110", {
  waitUntil: "domcontentloaded",
  timeout: 180000,
});
await page.waitForTimeout(1200);
await page.screenshot({ path: "docs/redesign-desktop.png", fullPage: true });
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({ path: "docs/redesign-mobile.png", fullPage: true });
console.log(await page.title());
await browser.close();

