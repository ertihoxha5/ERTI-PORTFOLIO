import { chromium } from "@playwright/test";
import { writeFile } from "node:fs/promises";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto("https://ertihoxha.com/", { waitUntil: "networkidle" });
await page.screenshot({ path: "docs/public-desktop.png", fullPage: true });
const inventory = await page.evaluate(() => ({
  title: document.title,
  text: document.body.innerText,
  links: [...document.querySelectorAll("a")].map((a) => ({
    text: a.textContent,
    href: a.getAttribute("href"),
  })),
  images: [...document.images].map((i) => ({
    src: i.getAttribute("src"),
    alt: i.alt,
  })),
  metadata: [...document.querySelectorAll("meta")].map((m) => ({
    name: m.name || m.getAttribute("property"),
    content: m.content,
  })),
}));
await writeFile(
  "docs/public-inventory.json",
  JSON.stringify(inventory, null, 2),
);
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({ path: "docs/public-mobile.png", fullPage: true });
console.log(
  JSON.stringify({
    title: inventory.title,
    links: inventory.links.length,
    images: inventory.images.length,
  }),
);
await browser.close();
