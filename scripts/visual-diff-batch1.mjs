import sharp from "sharp";
import fs from "fs";

async function diffPair(name, w, h) {
  const refPath = `docs/figma-references/${name}.png`;
  const localPath = `docs/local-captures/${name}.png`;
  if (!fs.existsSync(refPath) || !fs.existsSync(localPath)) {
    console.log(name, "missing files");
    return;
  }
  const ref = await sharp(refPath)
    .resize(w, h, { fit: "fill" })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const loc = await sharp(localPath)
    .resize(w, h, { fit: "fill" })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const a = ref.data;
  const b = loc.data;
  const out = Buffer.alloc(a.length);
  let diff = 0;
  const total = w * h;
  for (let i = 0; i < a.length; i += 4) {
    const dr = Math.abs(a[i] - b[i]);
    const dg = Math.abs(a[i + 1] - b[i + 1]);
    const db = Math.abs(a[i + 2] - b[i + 2]);
    const hot = dr > 40 || dg > 40 || db > 40;
    if (hot) {
      diff++;
      out[i] = 255;
      out[i + 1] = 0;
      out[i + 2] = 80;
      out[i + 3] = 255;
    } else {
      out[i] = a[i];
      out[i + 1] = a[i + 1];
      out[i + 2] = a[i + 2];
      out[i + 3] = 80;
    }
  }
  await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toFile(`docs/visual-diffs/${name}.png`);
  console.log(name, ((diff / total) * 100).toFixed(1) + "%");
}

await diffPair("010-cost-and-profit-dashboard", 1440, 3680);
await diffPair("001-admin-login", 1440, 1024);
await diffPair("002-admin-overview-dashboard", 1440, 1024);
await diffPair("003-financial-dashboard", 1440, 1400);
await diffPair("004-subscription-management", 1440, 1150);
