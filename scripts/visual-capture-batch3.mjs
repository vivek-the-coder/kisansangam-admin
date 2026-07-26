/**
 * Exact-frame local captures for Visual Batch 3.
 * Requires: ADMIN_UI_PREVIEW=true, `npm run dev` on BASE_URL.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "docs/visual-recovery/local-captures");
const BASE = process.env.VISUAL_BASE_URL || "http://127.0.0.1:3000";

const SCREENS = [
  { slug: "013-fertilizer-guide-management", route: "/data/fertilizer", w: 1440, h: 1024 },
  { slug: "014-market-prices-management", route: "/data/market-prices", w: 1440, h: 1024 },
  { slug: "015-weather-alert-rules-management", route: "/data/weather-alerts", w: 1440, h: 1024 },
  { slug: "016-notification-templates-management", route: "/data/notifications", w: 1440, h: 1024 },
  { slug: "017-language-content-management", route: "/data/language", w: 1440, h: 1024 },
  { slug: "018-ai-recommendation-rules", route: "/data/ai-rules", w: 1440, h: 1024 },
];

fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1024 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();

await page.addInitScript(() => {
  const style = document.createElement("style");
  style.textContent = `
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
      caret-color: transparent !important;
    }
  `;
  document.documentElement.appendChild(style);
});

for (const screen of SCREENS) {
  await page.setViewportSize({ width: screen.w, height: screen.h });
  const url = `${BASE}${screen.route}`;
  console.log(`Capturing ${screen.slug} ← ${url} @ ${screen.w}×${screen.h}`);
  await page.goto(url, { waitUntil: "networkidle", timeout: 120000 });
  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(500);
  const dest = path.join(outDir, `${screen.slug}.png`);
  await page.screenshot({
    path: dest,
    clip: { x: 0, y: 0, width: screen.w, height: screen.h },
    animations: "disabled",
  });
  console.log(`  → ${dest}`);
}

await browser.close();
console.log("Batch 3 local captures complete.");
