/**
 * Exact-frame local captures for Visual Batch 2.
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
  { slug: "005-employee-management", route: "/employees", w: 1440, h: 1024 },
  { slug: "006-user-verification-management", route: "/users", w: 1440, h: 1056 },
  { slug: "007-soil-testing-field-operations", route: "/soil", w: 1440, h: 1024 },
  { slug: "008-land-leasing-management", route: "/land-leasing", w: 1440, h: 1024 },
  { slug: "009-data-management-reports", route: "/data", w: 1440, h: 1256 },
  { slug: "011-crop-database-management", route: "/data/crops", w: 1440, h: 900 },
  { slug: "012-soil-database-management", route: "/data/soil", w: 1440, h: 1024 },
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
console.log("Batch 2 local captures complete.");
