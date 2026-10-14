import { chromium } from "@playwright/test";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
const roots = [
  [
    "campuslab-twin",
    "C:/Users/ertih/OneDrive/Desktop/campuslab twin/client/dist",
    "/",
  ],
  [
    "datacenter-simulator",
    "C:/Users/ertih/OneDrive/Desktop/datacenter simulator/dist",
    "/playground",
  ],
];
const browser = await chromium.launch({ channel: "chrome", headless: true });
for (const [name, root, route] of roots) {
  if (process.argv[2] && process.argv[2] !== name) continue;
  const server = createServer(async (req, res) => {
    try {
      let file = path.join(
        root,
        decodeURIComponent(new URL(req.url, "http://localhost").pathname),
      );
      if (!file.startsWith(path.resolve(root))) {
        res.writeHead(403).end();
        return;
      }
      let buf;
      try {
        buf = await readFile(file);
      } catch {
        file = path.join(root, "index.html");
        buf = await readFile(file);
      }
      const ext = path.extname(file);
      res.setHeader(
        "Content-Type",
        {
          ".js": "application/javascript",
          ".css": "text/css",
          ".html": "text/html",
          ".png": "image/png",
          ".svg": "image/svg+xml",
          ".glb": "model/gltf-binary",
        }[ext] || "application/octet-stream",
      );
      res.end(buf);
    } catch {
      res.writeHead(500).end();
    }
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const page = await browser.newPage({
    viewport: { width: 1440, height: 960 },
    deviceScaleFactor: 1,
  });
  await page.goto(`http://127.0.0.1:${server.address().port}${route}`);
  await page.waitForTimeout(2500);
  if (name === "datacenter-simulator") {
    await page.locator("canvas").first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
  }
  console.log(name, (await page.locator("body").innerText()).slice(0, 900));
  await page.screenshot({ path: `public/images/projects/${name}.png` });
  await page.close();
  await new Promise((r) => server.close(r));
}
await browser.close();
