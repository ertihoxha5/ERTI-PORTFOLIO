import { statSync, writeFileSync } from "node:fs";

const [, , url, outputPath, port = "9224"] = process.argv;

if (!url || !outputPath) {
  throw new Error("Usage: node .tmp-capture-fullpage.mjs <url> <outputPath> [port]");
}

const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) =>
  response.json(),
);
const pageTarget = targets.find((target) => target.type === "page");

if (!pageTarget?.webSocketDebuggerUrl) {
  throw new Error("No debuggable page target found.");
}

const socket = new WebSocket(pageTarget.webSocketDebuggerUrl);
const pending = new Map();
let nextId = 0;

socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  const request = pending.get(message.id);

  if (!request) {
    return;
  }

  pending.delete(message.id);

  if (message.error) {
    request.reject(
      new Error(`${message.error.message}: ${message.error.data ?? ""}`),
    );
    return;
  }

  request.resolve(message.result);
});

await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

function send(method, params = {}) {
  const id = ++nextId;
  socket.send(JSON.stringify({ id, method, params }));

  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });

    setTimeout(() => {
      if (!pending.has(id)) {
        return;
      }

      pending.delete(id);
      reject(new Error(`CDP command timed out: ${method}`));
    }, 20_000);
  });
}

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 1440,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
});
await send("Page.navigate", { url });
await new Promise((resolve) => setTimeout(resolve, 3_000));
await send("Runtime.evaluate", {
  expression:
    "document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true",
  awaitPromise: true,
});
await send("Runtime.evaluate", {
  expression:
    "new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))",
  awaitPromise: true,
});

const metrics = await send("Page.getLayoutMetrics");
const contentSize = metrics.cssContentSize ?? metrics.contentSize;
const width = Math.ceil(Math.max(1440, contentSize.width));
const height = Math.ceil(contentSize.height);

await send("Emulation.setDeviceMetricsOverride", {
  width: 1440,
  height,
  deviceScaleFactor: 1,
  mobile: false,
});
await send("Runtime.evaluate", { expression: "window.scrollTo(0, 0)" });
await new Promise((resolve) => setTimeout(resolve, 700));

const screenshot = await send("Page.captureScreenshot", {
  format: "png",
  fromSurface: true,
  captureBeyondViewport: true,
  clip: { x: 0, y: 0, width, height, scale: 1 },
});

writeFileSync(outputPath, Buffer.from(screenshot.data, "base64"));
socket.close();

console.log(
  JSON.stringify(
    { outputPath, width, height, bytes: statSync(outputPath).size },
    null,
    2,
  ),
);
