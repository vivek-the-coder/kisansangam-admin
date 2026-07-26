# Visual QA — Admin Visual Recovery

Comparison width: **1440px**.  
Statuses: `NOT_FETCHED` | `REFERENCE_CAPTURED` | `IMPLEMENTED` | `DIFF_REVIEW` | `PASS` | `BLOCKED`

## Strict metric gate (enforced)

| Metric | Rule |
| --- | --- |
| Raw absolute pixel diff | Informational only |
| Perceptual masked diff | **&lt; 3%** required for PASS; static target **&lt; 2%** |
| Layout bounding boxes | 0 material mismatches |
| Missing / extra elements | 0 |
| Wrong text or assets | 0 |
| Manual overlay | Approved |
| Tests / lint / build | Pass |

Tooling:
- Capture Batch 2: `node scripts/visual-capture-batch2.mjs`
- Capture Batch 3: `node scripts/visual-capture-batch3.mjs`
- Validate: `node scripts/visual-validate.mjs batch1|batch2|batch3`

Artifacts: `admin/docs/visual-recovery/{references,local-captures,diffs/raw,diffs/perceptual,overlays,heatmaps,masks,reports}/`

### Documented masks (only non-deterministic)

| Screen | Region | Reason |
| --- | --- | --- |
| Portal screens with header avatar | ~40×40 at header-right `(1368,28)` | Live account photo |
| Login | _(none)_ | Static frame |

**Never masked:** layout, typography, spacing, colors, cards, tables, charts, icons, copy, land/crop photos, badges.

Capture rules: identical width/height/deviceScale=1; fonts loaded; animations/transitions off; clip to exact Figma frame; no anisotropic stretch when normalizing.

---

## Visual Batch 1 — validation result (2026-07-25)

Prior “PASS” at 21–25% raw was **revoked**.

| Screen | Raw % | Perceptual % | Gate |
| --- | --- | --- | --- |
| 001 admin-login | 43.1 | **20.0** | **DIFF_REVIEW** |
| 002 admin-overview-dashboard | 56.1 | **24.3** | **DIFF_REVIEW** |
| 003 financial-dashboard | 51.4 | **22.7** | **DIFF_REVIEW** |
| 004 subscription-management | 58.9 | **22.2** | **DIFF_REVIEW** |
| 010 cost-and-profit-dashboard | 55.1 | **23.8** | **DIFF_REVIEW** |

Reports: `docs/visual-recovery/reports/batch1-summary.json`

---

## Visual Batch 2 — validation result (2026-07-25)

Seven dedicated hubs implemented + local assets downloaded. Exact-frame captures and strict metrics run. **None PASS** (perceptual 5.5–14.8% &gt; 3%).

| Screen | Raw % | Perc % | Overlay | Status |
| --- | --- | --- | --- | --- |
| 005 employees | 56.5 | 6.5 | generated | DIFF_REVIEW |
| 006 users | 56.1 | 9.3 | generated | DIFF_REVIEW |
| 007 soil ops | 63.7 | 6.9 | generated | DIFF_REVIEW |
| 008 land leasing | 65.0 | 5.5 | generated | DIFF_REVIEW |
| 009 data reports | 58.2 | 11.1 | generated | DIFF_REVIEW |
| 011 crop database | 75.7 | 14.8 | generated | DIFF_REVIEW |
| 012 soil database | 67.0 | 9.5 | generated | DIFF_REVIEW |

Manual overlay: **not approved** for PASS (material layout/header/asset mismatches remain).

Primary residual causes (not AA-only):
- Shared `AdminHeader` vs Figma per-screen header chrome (search/export/actions).
- Incomplete icon wiring (downloaded SVGs present; many KPIs still use inline paths).
- Land plot photos missing (MCP rasters were owner avatars).
- Crop/Soil detail composition and 900px crop frame density still diverge.
- Sidebar active/expanded state vs Figma may differ on some hubs.

Reports: `docs/visual-recovery/reports/batch2-summary.json`

---

## Visual Batch 3 — validation result (2026-07-25)

Six Data Management hubs. Dedicated components. Exact-frame captures. **None PASS** (perceptual 8.5–10.1% &gt; 3%).

| Screen | Route | Raw % | Perc % | Overlay | Status |
| --- | --- | --- | --- | --- | --- |
| 013 fertilizer | `/data/fertilizer` | 66.6 | 9.8 | generated | DIFF_REVIEW |
| 014 market prices | `/data/market-prices` | 58.4 | 9.1 | generated | DIFF_REVIEW |
| 015 weather alerts | `/data/weather-alerts` | 62.1 | 9.1 | generated | DIFF_REVIEW |
| 016 notifications | `/data/notifications` | 64.3 | 8.5 | generated | DIFF_REVIEW |
| 017 language | `/data/language` | 52.5 | 10.1 | generated | DIFF_REVIEW |
| 018 AI rules | `/data/ai-rules` | 60.4 | 10.1 | generated | DIFF_REVIEW |

Manual overlay: **not approved** for PASS.

Residual causes:
- Shared `AdminHeader` vs Figma per-screen chrome.
- Truncated SVG downloads (20-cap) + some inline/named gap icons.
- Detail-panel / table density and right-rail composition still diverge.

Reports: `docs/visual-recovery/reports/batch3-summary.json`

---

## Visual Batch 4 — implementation complete; pixel gate deferred

Nine operational/detail/form screens have dedicated components and wired routes. References stored as `019`–`027-*.png`.

Strict capture/diff/overlay pass was **not** executed in the latest implementation-only session. Treat status as **IMPLEMENTED** until metrics are run.

Authoritative navigation board updated to:
https://www.figma.com/board/rEq7zHIhxgLCU37SZXkoBt/flowchart-adm
(previous FigJam superseded).

See `TRACKER.md` / `NAVIGATION_MAP.md`.

---

## Visual Batch 5 & 6 — implementation complete; pixel gate deferred

**Batch 5 (D):** 18 create/edit workflow screens — dedicated components wired; status **IMPLEMENTED**.  
**Batch 6 (E):** 14 market/weather/notification screens — dedicated components wired; status **IMPLEMENTED**.

Shared building blocks:
- `src/components/workflow/FormControls.tsx`
- `src/features/workflows/DedicatedWorkflowScreens.tsx`
- `src/features/workflows/batch56Configs.ts`

Strict capture/diff/overlay pass was **not** executed. Figma per-screen assets / references `028+` not downloaded (MCP unavailable).

See `TRACKER.md` for full index tables. Batches F–H remain on `WorkflowScreenView`.

---

## Visual Batch 7 & 8 — implementation complete; pixel gate deferred

**Batch 7 (F):** 10 AI rules + language workflow screens — **IMPLEMENTED**.  
**Batch 8 (G):** 8 soil field operation screens — **IMPLEMENTED**.

Configs: `src/features/workflows/batch78Configs.ts`

Batch H (land leasing) remains on `WorkflowScreenView`.

---

## Visual Batch 9 — land leasing complete; Batches 10–11 N/A

**Batch 9 (H):** 9 land leasing workflow screens — **IMPLEMENTED**. Config: `batch9Configs.ts`.

**Batches 10–11:** No remaining navigable Figma screens. Manifest ends after Batch H (excluded frame `56:2`). Further work = pixel gate / DIFF_REVIEW rework, not new batches.

