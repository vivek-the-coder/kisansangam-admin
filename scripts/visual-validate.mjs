/**
 * Strict visual validation for Admin Visual Recovery.
 *
 * Outputs:
 * - raw absolute pixel diff %
 * - perceptual (blurred + AA-tolerant) masked diff %
 * - 50% overlay
 * - threshold heatmap
 * - changed-region bounding boxes
 *
 * Masks are ONLY for documented non-deterministic regions (see VISUAL_QA.md).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const vr = path.join(root, "docs/visual-recovery");

/** Documented masks only — never layout/content. Coordinates at frame size. */
const MASKS = {
  "001-admin-login": [],
  "002-admin-overview-dashboard": [
    // Live account photo in header (right)
    { x: 1368, y: 28, w: 40, h: 40, reason: "live account photo" },
  ],
  "003-financial-dashboard": [
    { x: 1368, y: 28, w: 40, h: 40, reason: "live account photo" },
  ],
  "004-subscription-management": [
    { x: 1368, y: 28, w: 40, h: 40, reason: "live account photo" },
  ],
  "010-cost-and-profit-dashboard": [
    { x: 1368, y: 28, w: 40, h: 40, reason: "live account photo" },
  ],
};

const BATCH1 = [
  { slug: "001-admin-login", w: 1440, h: 1024 },
  { slug: "002-admin-overview-dashboard", w: 1440, h: 1024 },
  { slug: "003-financial-dashboard", w: 1440, h: 1400 },
  { slug: "004-subscription-management", w: 1440, h: 1150 },
  { slug: "010-cost-and-profit-dashboard", w: 1440, h: 3680 },
];

const BATCH2 = [
  { slug: "005-employee-management", w: 1440, h: 1024 },
  { slug: "006-user-verification-management", w: 1440, h: 1056 },
  { slug: "007-soil-testing-field-operations", w: 1440, h: 1024 },
  { slug: "008-land-leasing-management", w: 1440, h: 1024 },
  { slug: "009-data-management-reports", w: 1440, h: 1256 },
  { slug: "011-crop-database-management", w: 1440, h: 900 },
  { slug: "012-soil-database-management", w: 1440, h: 1024 },
];

const BATCH3 = [
  { slug: "013-fertilizer-guide-management", w: 1440, h: 1024 },
  { slug: "014-market-prices-management", w: 1440, h: 1024 },
  { slug: "015-weather-alert-rules-management", w: 1440, h: 1024 },
  { slug: "016-notification-templates-management", w: 1440, h: 1024 },
  { slug: "017-language-content-management", w: 1440, h: 1024 },
  { slug: "018-ai-recommendation-rules", w: 1440, h: 1024 },
];

for (const slug of [...BATCH2, ...BATCH3].map((s) => s.slug)) {
  if (!MASKS[slug]) {
    MASKS[slug] = [
      { x: 1368, y: 28, w: 40, h: 40, reason: "live account photo" },
    ];
  }
}

function ensureDirs() {
  for (const d of [
    "references",
    "local-captures",
    "diffs/raw",
    "diffs/perceptual",
    "overlays",
    "heatmaps",
    "masks",
    "reports",
  ]) {
    fs.mkdirSync(path.join(vr, d), { recursive: true });
  }
}

/** Exact frame size without stretching: cover-crop from top-left then pad. */
async function toExactFrame(inputPath, w, h) {
  const img = sharp(inputPath);
  const meta = await img.metadata();
  const srcW = meta.width || w;
  const srcH = meta.height || h;

  // Prefer exact match
  if (srcW === w && srcH === h) {
    return img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  }

  // Scale uniformly to cover width, then crop/pad height — no anisotropic stretch
  const scale = w / srcW;
  const scaledH = Math.round(srcH * scale);
  let pipeline = sharp(inputPath).resize(w, scaledH, { fit: "fill" });

  if (scaledH >= h) {
    pipeline = pipeline.extract({ left: 0, top: 0, width: w, height: h });
  } else {
    pipeline = pipeline.extend({
      top: 0,
      bottom: h - scaledH,
      left: 0,
      right: 0,
      background: { r: 245, g: 247, b: 245, alpha: 1 },
    });
  }

  return pipeline.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
}

function applyMasks(data, w, h, masks) {
  const out = Buffer.from(data);
  for (const m of masks) {
    for (let y = m.y; y < Math.min(h, m.y + m.h); y++) {
      for (let x = m.x; x < Math.min(w, m.x + m.w); x++) {
        const i = (y * w + x) * 4;
        // Copy ref into both later; mark mask as transparent magenta sentinel in mask preview
        out[i] = 0;
        out[i + 1] = 255;
        out[i + 2] = 0;
        out[i + 3] = 0; // alpha 0 → ignored in compare by treating as equal
      }
    }
  }
  return out;
}

function maskEqualize(ref, loc, w, h, masks) {
  const a = Buffer.from(ref);
  const b = Buffer.from(loc);
  for (const m of masks) {
    for (let y = m.y; y < Math.min(h, m.y + m.h); y++) {
      for (let x = m.x; x < Math.min(w, m.x + m.w); x++) {
        const i = (y * w + x) * 4;
        b[i] = a[i];
        b[i + 1] = a[i + 1];
        b[i + 2] = a[i + 2];
        b[i + 3] = a[i + 3];
      }
    }
  }
  return { a, b };
}

function boundingBoxes(diffPng, w, h, threshold = 40) {
  const boxes = [];
  const visited = new Uint8Array(w * h);
  const data = diffPng.data;

  function isHot(i) {
    return data[i] > 200 && data[i + 1] < 80; // red-ish from pixelmatch
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      if (visited[idx]) continue;
      const i = idx * 4;
      if (!isHot(i)) continue;

      // flood fill bbox
      let minX = x,
        maxX = x,
        minY = y,
        maxY = y;
      const stack = [[x, y]];
      visited[idx] = 1;
      while (stack.length) {
        const [cx, cy] = stack.pop();
        minX = Math.min(minX, cx);
        maxX = Math.max(maxX, cx);
        minY = Math.min(minY, cy);
        maxY = Math.max(maxY, cy);
        for (const [nx, ny] of [
          [cx + 1, cy],
          [cx - 1, cy],
          [cx, cy + 1],
          [cx, cy - 1],
        ]) {
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const nidx = ny * w + nx;
          if (visited[nidx]) continue;
          if (!isHot(nidx * 4)) continue;
          visited[nidx] = 1;
          stack.push([nx, ny]);
        }
      }
      const bw = maxX - minX + 1;
      const bh = maxY - minY + 1;
      if (bw * bh >= 64) {
        boxes.push({ x: minX, y: minY, w: bw, h: bh, area: bw * bh });
      }
    }
  }
  boxes.sort((p, q) => q.area - p.area);
  return boxes.slice(0, 40);
}

async function validateOne({ slug, w, h }) {
  const legacyRef = path.join(root, "docs/figma-references", `${slug}.png`);
  const legacyLocal = path.join(root, "docs/local-captures", `${slug}.png`);
  const refPath = fs.existsSync(path.join(vr, "references", `${slug}.png`))
    ? path.join(vr, "references", `${slug}.png`)
    : legacyRef;
  const localPath = fs.existsSync(path.join(vr, "local-captures", `${slug}.png`))
    ? path.join(vr, "local-captures", `${slug}.png`)
    : legacyLocal;

  if (!fs.existsSync(refPath) || !fs.existsSync(localPath)) {
    return { slug, error: "missing_capture", refPath, localPath };
  }

  const refMeta = await sharp(refPath).metadata();
  const locMeta = await sharp(localPath).metadata();

  const refRaw = await toExactFrame(refPath, w, h);
  const locRaw = await toExactFrame(localPath, w, h);
  const masks = MASKS[slug] || [];

  // Persist normalized frames for audit
  await sharp(refRaw.data, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toFile(path.join(vr, "references", `${slug}.png`));
  await sharp(locRaw.data, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toFile(path.join(vr, "local-captures", `${slug}.png`));

  // Mask preview
  if (masks.length) {
    const preview = Buffer.from(refRaw.data);
    for (const m of masks) {
      for (let y = m.y; y < Math.min(h, m.y + m.h); y++) {
        for (let x = m.x; x < Math.min(w, m.x + m.w); x++) {
          const i = (y * w + x) * 4;
          preview[i] = 255;
          preview[i + 1] = 0;
          preview[i + 2] = 255;
          preview[i + 3] = 180;
        }
      }
    }
    await sharp(preview, { raw: { width: w, height: h, channels: 4 } })
      .png()
      .toFile(path.join(vr, "masks", `${slug}.png`));
  }

  const { a: refEq, b: locEq } = maskEqualize(
    refRaw.data,
    locRaw.data,
    w,
    h,
    masks,
  );

  // Raw absolute
  const rawDiff = new PNG({ width: w, height: h });
  const rawCount = pixelmatch(refEq, locEq, rawDiff.data, w, h, {
    threshold: 0.0,
    includeAA: true,
  });
  const rawPct = (rawCount / (w * h)) * 100;
  fs.writeFileSync(
    path.join(vr, "diffs/raw", `${slug}.png`),
    PNG.sync.write(rawDiff),
  );

  // Perceptual: slight blur + AA-tolerant threshold
  const refBlur = await sharp(refEq, { raw: { width: w, height: h, channels: 4 } })
    .blur(0.6)
    .ensureAlpha()
    .raw()
    .toBuffer();
  const locBlur = await sharp(locEq, { raw: { width: w, height: h, channels: 4 } })
    .blur(0.6)
    .ensureAlpha()
    .raw()
    .toBuffer();
  const { a: refB, b: locB } = maskEqualize(refBlur, locBlur, w, h, masks);

  const percDiff = new PNG({ width: w, height: h });
  const percCount = pixelmatch(refB, locB, percDiff.data, w, h, {
    threshold: 0.12,
    includeAA: false,
  });
  const percPct = (percCount / (w * h)) * 100;
  fs.writeFileSync(
    path.join(vr, "diffs/perceptual", `${slug}.png`),
    PNG.sync.write(percDiff),
  );

  // 50% overlay
  await sharp(refEq, { raw: { width: w, height: h, channels: 4 } })
    .composite([
      {
        input: await sharp(locEq, { raw: { width: w, height: h, channels: 4 } })
          .ensureAlpha(0.5)
          .png()
          .toBuffer(),
        blend: "over",
      },
    ])
    .png()
    .toFile(path.join(vr, "overlays", `${slug}.png`));

  // Heatmap (thresholded)
  await sharp(percDiff.data, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toFile(path.join(vr, "heatmaps", `${slug}.png`));

  const boxes = boundingBoxes(percDiff, w, h);
  const gate =
    percPct < 3 && boxes.filter((b) => b.area > 5000).length === 0
      ? "PASS_CANDIDATE"
      : "DIFF_REVIEW";

  const report = {
    slug,
    frame: { w, h },
    sourceMeta: {
      ref: { w: refMeta.width, h: refMeta.height },
      local: { w: locMeta.width, h: locMeta.height },
      dimMatch:
        refMeta.width === w &&
        refMeta.height === h &&
        locMeta.width === w &&
        locMeta.height === h,
    },
    masks,
    rawDiffPct: Number(rawPct.toFixed(3)),
    perceptualDiffPct: Number(percPct.toFixed(3)),
    changedBoxes: boxes.length,
    topBoxes: boxes.slice(0, 10),
    gate,
  };

  fs.writeFileSync(
    path.join(vr, "reports", `${slug}.json`),
    JSON.stringify(report, null, 2),
  );
  console.log(
    `${slug} raw=${report.rawDiffPct}% perc=${report.perceptualDiffPct}% boxes=${boxes.length} → ${gate}`,
  );
  return report;
}

ensureDirs();
const batch = (process.argv[2] || "batch1").toLowerCase();
const screens =
  batch === "batch3" ? BATCH3 : batch === "batch2" ? BATCH2 : BATCH1;
const summaryName =
  batch === "batch3"
    ? "batch3-summary.json"
    : batch === "batch2"
      ? "batch2-summary.json"
      : "batch1-summary.json";
const results = [];
for (const screen of screens) {
  results.push(await validateOne(screen));
}
fs.writeFileSync(
  path.join(vr, "reports", summaryName),
  JSON.stringify(results, null, 2),
);
console.log(`\nWrote docs/visual-recovery/reports/${summaryName}`);
