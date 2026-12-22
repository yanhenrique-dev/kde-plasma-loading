// Regera os 100 quadros da animação (Chromium headless via Playwright).
// Uso:  node source/render-frames.cjs [pasta-de-saida]
// Saida padrao: contents/splash/images/frames/
// Pre-requisito: npm i -D playwright-core  (e um Chromium; ou defina CHROMIUM_PATH)
const fs = require("fs");
const path = require("path");

let chromium;
try {
  ({ chromium } = require("playwright-core"));
} catch {
  ({ chromium } = require("playwright"));
}

(async () => {
  const outDir = process.argv[2] || path.join(__dirname, "..", "contents", "splash", "images", "frames");
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ["--no-sandbox"],
  });
  const page = await browser.newPage({ viewport: { width: 400, height: 400 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("file://" + path.resolve(__dirname, "render-loop.html"));
  await page.waitForTimeout(150);
  const N = 100;
  for (let k = 0; k < N; k++) {
    const phase = k * 24; // 100 quadros cobrindo o ciclo de 2400 ms
    await page.evaluate((ms) => window.__setPhase(ms), phase);
    const name = "frame-" + String(k + 1).padStart(3, "0") + ".png";
    await page.screenshot({ path: path.join(outDir, name), omitBackground: true, clip: { x: 0, y: 0, width: 400, height: 400 } });
  }
  console.log("frames:", fs.readdirSync(outDir).filter((f) => f.endsWith(".png")).length, "errors:", JSON.stringify(errors));
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
