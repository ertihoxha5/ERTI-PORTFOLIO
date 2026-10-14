import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";

const base = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:3111";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
});
const page = await context.newPage();
const runtimeErrors = [];
page.on("pageerror", (error) => runtimeErrors.push(error.message));
const report = {
  breakpoints: [],
  routes: [],
  accessibility: [],
  interactions: [],
};
const routes = [
  "/",
  "/about",
  "/projects",
  "/experience",
  "/blog",
  "/contact",
  "/projects/campuslab-twin",
  "/projects/fluxboard",
  "/projects/datacenter-simulator",
  "/projects/petcare",
];
try {
  for (const route of routes) {
    const response = await page.goto(base + route, {
      waitUntil: "networkidle",
      timeout: 180000,
    });
    assert.equal(response.status(), 200, route);
    assert.equal(
      await page.locator("h1").count(),
      1,
      `${route}: one primary heading`,
    );
    assert.equal(
      await page.locator("main").count(),
      1,
      `${route}: one main landmark`,
    );
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    assert.equal(
      canonical.replace(/\/$/, ""),
      `https://ertihoxha.com${route === "/" ? "" : route}`,
    );
    const failedImages = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter((img) => img.complete && !img.naturalWidth)
          .map((img) => img.src),
      );
    assert.deepEqual(failedImages, [], `${route}: no broken images`);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    report.accessibility.push({
      route,
      viewport: 1440,
      violations: result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          summary: n.failureSummary,
        })),
      })),
    });
    report.routes.push({ route, status: response.status(), canonical });
    console.log(`Checked ${route}`);
  }
  await page.goto(base, { waitUntil: "networkidle" });
  for (const width of [375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.waitForTimeout(200);
    const bounds = await page.evaluate(() => ({
      viewport: innerWidth,
      content: document.documentElement.scrollWidth,
    }));
    assert.ok(
      bounds.content <= bounds.viewport + 1,
      `${width}px horizontal overflow: ${bounds.content}`,
    );
    report.breakpoints.push(bounds);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 70));
    }
    scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(700);
  await page.screenshot({ path: "docs/redesign-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "docs/redesign-mobile.png", fullPage: true });
  await page
    .getByRole("button", { name: "Open navigation", exact: true })
    .click();
  assert.ok(await page.getByRole("dialog").isVisible());
  const menuAxe = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  report.accessibility.push({
    route: "mobile menu",
    viewport: 390,
    violations: menuAxe.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    })),
  });
  await page.keyboard.press("Escape");
  assert.equal(
    await page
      .getByRole("button", { name: "Open navigation", exact: true })
      .evaluate((el) => el === document.activeElement),
    true,
  );
  await page
    .getByRole("button", { name: "Open navigation", exact: true })
    .click();
  await page
    .getByRole("navigation", { name: "Mobile navigation", exact: true })
    .getByRole("link", { name: "About" })
    .click();
  await page.waitForURL("**/about");
  assert.equal(await page.getByRole("dialog").isVisible(), false);
  report.interactions.push(
    "Mobile navigation opens, closes with Escape, restores focus, and navigates",
  );
  await page.goto(base + "/contact", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Prepare message" }).click();
  assert.equal(await page.locator(".field-error").count(), 4);
  assert.equal(
    await page.locator("#name").evaluate((el) => el === document.activeElement),
    true,
  );
  await page.getByLabel("Your name").fill("Portfolio Test");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Subject", { exact: true }).fill("A & B: project idea");
  await page
    .getByLabel("Your message")
    .fill("This is a local form validation check. No email will be sent.");
  await page.getByRole("button", { name: "Prepare message" }).click();
  assert.ok(await page.getByText("Your message is ready.").isVisible());
  assert.equal(await page.locator(".field-error").count(), 0);
  const emailLink = await page
    .getByRole("link", { name: "Open email app" })
    .getAttribute("href");
  assert.ok(
    emailLink.startsWith("mailto:hi@ertihoxha.com?subject=A%20%26%20B"),
  );
  const formAxe = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  report.accessibility.push({
    route: "contact success state",
    viewport: 390,
    violations: formAxe.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    })),
  });
  await page.screenshot({ path: "docs/contact-mobile.png", fullPage: true });
  report.interactions.push(
    "Contact validation, error focus, encoded mailto, and honest ready state",
  );
  const missing = await page.goto(base + "/projects/does-not-exist", {
    waitUntil: "networkidle",
  });
  assert.equal(missing.status(), 404);
  report.interactions.push("Unknown project returns 404");
  const reduced = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(base, { waitUntil: "networkidle" });
  assert.equal(await reducedPage.locator(".session-intro").count(), 0);
  assert.equal(
    await reducedPage
      .locator(".hero h1 > span")
      .first()
      .evaluate((el) => getComputedStyle(el).animationName),
    "none",
  );
  report.interactions.push(
    "Reduced motion disables intro and headline animation",
  );
  await reduced.close();
  assert.deepEqual(runtimeErrors, [], "No uncaught browser errors");
  await writeFile(
    "docs/verification.json",
    JSON.stringify({ ...report, runtimeErrors }, null, 2),
  );
  const violations = report.accessibility.flatMap(
    (result) => result.violations,
  );
  assert.equal(
    violations.length,
    0,
    `${violations.length} accessibility violations; see docs/verification.json`,
  );
  console.log("All portfolio checks passed.");
} catch (error) {
  await writeFile(
    "docs/verification.json",
    JSON.stringify({ ...report, runtimeErrors, error: error.message }, null, 2),
  );
  throw error;
} finally {
  await browser.close();
}

