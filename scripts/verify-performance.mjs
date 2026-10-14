import { chromium } from "@playwright/test";
import assert from "node:assert/strict";

const base = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3113";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    const errors = [];
    let documents = 0;
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => {
      if (request.isNavigationRequest() && request.frame() === page.mainFrame()) documents++;
    });
    await page.goto(base, { waitUntil: "networkidle" });
    assert.equal(await page.locator(".session-intro").count(), 0);
    assert.equal(await page.locator(".hero-art").evaluate((el) => getComputedStyle(el).opacity), "1");
    const timings = [];
    for (const route of ["about", "projects", "experience", "blog", "contact", ""]) {
      if (width < 901) await page.getByRole("button", { name: "Open navigation", exact: true }).click();
      const nav = page.getByRole("navigation", { name: width < 901 ? "Mobile navigation" : "Primary navigation", exact: true });
      const link = width >= 901 && route === "contact"
        ? page.locator(".header-contact")
        : nav.locator(`a[href="/${route}"]`);
      const started = performance.now();
      await link.click();
      await page.waitForURL(base + "/" + route);
      await page.locator("h1").waitFor({ state: "visible" });
      timings.push({ route: "/" + route, milliseconds: Math.round(performance.now() - started) });
      assert.equal(await page.locator(".page-intro.motion-enter").count(), 0);
      assert.equal(await page.getByRole("dialog").isVisible(), false);
    }
    assert.equal(documents, 1, "Navigation must reuse the document");
    await page.locator(".contact-cta").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    assert.equal(await page.locator(".cta-copy").evaluate((el) => getComputedStyle(el).opacity), "1");
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await page.locator(".cta-wire-spin").evaluate((el) => getComputedStyle(el).animationName), "none");
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ width, documents, timings }));
    await context.close();
  }
  const noJS = await browser.newContext({ javaScriptEnabled: false });
  const page = await noJS.newPage();
  await page.goto(base);
  assert.equal(await page.locator("h1").isVisible(), true);
  assert.equal(await page.locator(".session-intro").count(), 0);
  await noJS.close();
  console.log("Passed: client navigation, immediate content, mobile menu, scroll reveals, reduced motion, and server-rendered content.");
} finally {
  await browser.close();
}
