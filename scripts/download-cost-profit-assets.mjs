import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(
  __dirname,
  "../public/figma-assets/cost-and-profit-dashboard",
);
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(path.join(outDir, "avatars"), { recursive: true });

const assets = {
  "banknote.svg":
    "https://www.figma.com/api/mcp/asset/df42bfb4-98ba-466b-807e-c7d9a1380761",
  "receipt.svg":
    "https://www.figma.com/api/mcp/asset/f2e68644-9bb4-42f2-8f38-3036cfd76790",
  "trending-up.svg":
    "https://www.figma.com/api/mcp/asset/5d25dbe8-4213-4996-86e2-e97dc8f67842",
  "wallet.svg":
    "https://www.figma.com/api/mcp/asset/dcb01a04-4695-416a-a19f-afd365d1bca4",
  "percent.svg":
    "https://www.figma.com/api/mcp/asset/48c1834b-3e68-4a03-bcc1-9eeeb90c0b0c",
  "truck.svg":
    "https://www.figma.com/api/mcp/asset/a29b7576-d36f-4e53-b402-c7d43baf6d72",
  "users.svg":
    "https://www.figma.com/api/mcp/asset/482b30c9-95b2-42d7-b9d9-e61655fe9387",
  "cloud.svg":
    "https://www.figma.com/api/mcp/asset/fc0a87b7-37f5-471a-8d7d-f77bb830f367",
  "lightbulb.svg":
    "https://www.figma.com/api/mcp/asset/bbffaf6a-665a-4022-8ddf-6d453018b128",
  "alert-triangle.svg":
    "https://www.figma.com/api/mcp/asset/1fadcd74-3ed5-4cd9-b911-d31d36055035",
  "chevron-right.svg":
    "https://www.figma.com/api/mcp/asset/7d91076a-61f2-4eb0-a39c-d0d36cb680e1",
  "info.svg":
    "https://www.figma.com/api/mcp/asset/82bf8903-c5f4-4cda-890a-70b603a0879f",
  "check-circle.svg":
    "https://www.figma.com/api/mcp/asset/3024fe2b-26fa-4736-8de7-81fdc4329e61",
  "alert-circle.svg":
    "https://www.figma.com/api/mcp/asset/4d7e9d70-c811-47d5-95fd-f2acdc505990",
  "info-muted.svg":
    "https://www.figma.com/api/mcp/asset/bc536bc6-c621-45c9-a38e-46af9559ca9d",
  "download.svg":
    "https://www.figma.com/api/mcp/asset/edb7a5f0-2b88-4364-b668-0165eb4e74d5",
  "avatars/avatar-1.png":
    "https://www.figma.com/api/mcp/asset/c2fb7cd3-6589-4d38-92b8-0893a211fdee",
  "avatars/avatar-2.png":
    "https://www.figma.com/api/mcp/asset/f0beb88f-abff-4732-874e-7bb56e6cadca",
};

for (const [name, url] of Object.entries(assets)) {
  const dest = path.join(outDir, name);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const result = spawnSync("curl.exe", ["-L", "-o", dest, url], {
    encoding: "utf8",
  });
  if (result.status !== 0) {
    console.error("Failed", name, result.stderr);
    process.exit(1);
  }
  console.log("saved", name, fs.statSync(dest).size);
}
