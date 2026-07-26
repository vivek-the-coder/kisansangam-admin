# KisanSangam Admin Frontend — Full Gap Audit Report

**Date:** 26 July 2026  
**Scope:** Admin Next.js app (`admin/`) — routes, screens, navigation, visual recovery, assets, mocks, UX wiring  
**Method:** Ledger vs filesystem inventory, hub CTA audit, asset/reference counts, config/mock review  
**Environment:** `ADMIN_UI_PREVIEW=true` (frontend-first; mock mutations only)

---

## 1. Executive summary

| Dimension | Result |
| --- | --- |
| Navigable screens (SCREEN_LEDGER) | **86** — all have routes |
| `page.tsx` files under `src/app` | **88** (includes unauthorized + data hub parent) |
| Dedicated `*Screen.tsx` under `features/` | **83** (+ hub/dashboard components) |
| Portal pages still on `WorkflowScreenView` | **0** |
| Visual Batches 1–3 | **DIFF_REVIEW** (pixel gate failed) |
| Visual Batches 4–9 | **IMPLEMENTED** (pixel gate **not run**) |
| Visual Batches 10–11 | **N/A** — no remaining navigable Figma screens |
| Figma reference PNGs | **27 / 86** (001–027 only) |
| `public/figma-assets/` folders | **28** (hubs + Batch 4; none for Batches 5–9 workflows) |

**Bottom line:** The admin frontend is **route-complete** and **mock-wired**. It is **not** pixel-complete. There are **only 9 visual batches** (no 10–11). Navigation Repair Batch (P0 CTAs + dynamic soil/land detail) was completed 26 Jul 2026. Remaining work is visual QA for all 86 screens, then cleanup and Firebase.

---

## Corrected batch framing (authoritative)

```text
Total visual batches: 9
Final PASS batches: 0
Batches still requiring visual work: 9
Additional screen-building batches: 0
Screens needing final visual completion: 86
```

| Visual batch | Screens | Status |
| --- | ---: | --- |
| 1 | 5 | DIFF_REVIEW |
| 2 | 7 | DIFF_REVIEW |
| 3 | 6 | DIFF_REVIEW |
| 4 | 9 | IMPLEMENTED (gate not run) |
| 5 | 18 | IMPLEMENTED (gate not run) |
| 6 | 14 | IMPLEMENTED (gate not run) |
| 7 | 10 | IMPLEMENTED (gate not run) |
| 8 | 8 | IMPLEMENTED (gate not run) |
| 9 | 9 | IMPLEMENTED (gate not run) |
| 10–11 | 0 | N/A |

### Recommended order (do not add screen batches)

1. ~~Navigation Repair Batch~~ **DONE**
2. Visual Batch 4 QA (1440px capture / diff / overlay)
3. Fetch Figma references/assets for 028–086
4. Visual QA + rebuild Batches 5–9 (thin templates)
5. Rework Batches 1–3 until PASS
6. Remove dead/redundant code
7. Firebase backend integration

## 2. Inventory

### 2.1 Screen ledger vs implementation

| Category | Ledger count | Status |
| --- | --- | --- |
| Login | 1 | Implemented (`AdminLoginScreen`) |
| Batch A / Visual 1 core | Login + dashboard + finance + subscriptions + cost-profit | Implemented; visual **DIFF_REVIEW** |
| Batch B hubs (Visual 2–3) | 16 hubs incl. data children | Implemented; visual **DIFF_REVIEW** |
| Batch C (Visual 4) | 9 queues/details/forms | Dedicated custom screens; **IMPLEMENTED** (no pixel gate) |
| Batch D (Visual 5) | 18 create/edit | Dedicated via `Dedicated*` + `batch56Configs`; **IMPLEMENTED** |
| Batch E (Visual 6) | 14 market/weather/notifications | Same pattern; **IMPLEMENTED** |
| Batch F (Visual 7) | 10 AI + language | `batch78Configs`; **IMPLEMENTED** |
| Batch G (Visual 8) | 8 soil field ops | `batch78Configs`; **IMPLEMENTED** |
| Batch H (Visual 9) | 9 land leasing | `batch9Configs`; **IMPLEMENTED** |
| Excluded | Figma `56:2` “image” | Not a route |

**Extra route (valid):** `/data` — Data Management parent hub (not counted as a separate Figma “workflow” in Batches C–H).

**Unauthorized:** `/unauthorized` — access denial page (outside Figma ledger).

### 2.2 File counts (verified)

| Artifact | Count | Path |
| --- | --- | --- |
| `page.tsx` | 88 | `admin/src/app/**` |
| `*Screen.tsx` | 83 | `admin/src/features/**` |
| `*Hub.tsx` | 17 | mostly **unused** by pages |
| `figma-assets/` directories | 28 | `admin/public/figma-assets/` |
| Reference PNGs | 27 | `admin/docs/visual-recovery/references/` |
| `WorkflowScreenView` imports in `src/` | 0 | file still exists as dead code |

### 2.3 Asset folders present

```
add-employee-form
admin-login
admin-overview-dashboard
ai-recommendation-rules
block-user-confirmation
cost-and-profit-dashboard
crop-database-management
data-management-reports
documents-pending-verification
employee-management
failed-payments
fertilizer-guide-management
financial-dashboard
land-leasing-management
language-content-management
manage-subscription-detail
market-prices-management
notification-templates-management
pending-land-listing-approvals
pending-soil-test-assignments
shared
soil-database-management
soil-testing-field-operations
soil-testing-operations-detail
subscription-management
user-full-profile
user-verification-management
weather-alert-rules-management
```

**Missing:** folders for all Batch 5–9 workflow slugs (e.g. `add-new-crop`, `edit-price`, `view-lease-detail`, …).

---

## 3. Visual recovery status

### 3.1 Status vocabulary

`NOT_FETCHED` | `REFERENCE_CAPTURED` | `IMPLEMENTED` | `DIFF_REVIEW` | `PASS` | `BLOCKED`

Strict PASS gate (historical): identical capture dimensions; perceptual diff **&lt; 3%** (static target **&lt; 2%**); overlay approved; no material layout/content mismatch. Raw % is informational only. Do **not** accept ~20%+ as PASS.

### 3.2 By visual batch

| Visual batch | Ledger | Screens | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Core | 5 | **DIFF_REVIEW** | Perc ~20–24%; prior PASS revoked |
| 2 | Ops hubs | 7 | **DIFF_REVIEW** | Perc ~5.5–14.8% |
| 3 | Data hubs | 6 | **DIFF_REVIEW** | Perc ~8.5–10.1% |
| 4 | Batch C | 9 | **IMPLEMENTED** | Custom layouts; gate deferred |
| 5 | Batch D | 18 | **IMPLEMENTED** | Config-driven `Dedicated*`; gate deferred |
| 6 | Batch E | 14 | **IMPLEMENTED** | Same |
| 7 | Batch F | 10 | **IMPLEMENTED** | Same |
| 8 | Batch G | 8 | **IMPLEMENTED** | Same |
| 9 | Batch H | 9 | **IMPLEMENTED** | Same |
| 10–11 | — | 0 | **N/A** | Manifest ends at H; `56:2` excluded |

### 3.3 Reference PNG coverage

| Range | Coverage |
| --- | --- |
| `001`–`027` | Present (login + Batches 1–4) |
| `028`+ | **Missing** (Batches 5–9) |

### 3.4 Implementation pattern risk

| Pattern | Batches | Fidelity |
| --- | --- | --- |
| Custom Figma-oriented layouts | 1–4 (hubs + Batch 4 screens) | Higher; still fail or unproven vs gate |
| Thin wrappers over `DedicatedFormScreen` / `Confirm` / `Success` / `Detail` / `Queue` | 5–9 (~59 screens) | **Medium–low** vs unique Figma frames |

Shared building blocks:

- `admin/src/components/workflow/FormControls.tsx`
- `admin/src/features/workflows/DedicatedWorkflowScreens.tsx`
- `admin/src/features/workflows/batch56Configs.ts`
- `admin/src/features/workflows/batch78Configs.ts`
- `admin/src/features/workflows/batch9Configs.ts`

---

## 4. Navigation and UX wiring

### 4.1 Sidebar (`NAV_CONFIG`)

**Complete** for top-level and Data Management children:

- Dashboard, Users, Subscriptions, Finance (+ Cost & Profit), Employees, Soil Testing, Land Leasing, Data Management (+ crops, soil, fertilizer, market-prices, weather-alerts, notifications, language, ai-rules)

### 4.2 Hub component dual layer

Many `*Hub.tsx` components exist, but **live pages** usually mount `*ManagementScreen` / dedicated screens instead.

| Route | Live component | Unused alternate |
| --- | --- | --- |
| `/finance` | `FinancialDashboardHub` | — (Hub is live) |
| `/subscriptions` | `SubscriptionManagementHub` | — (Hub is live) |
| `/finance/cost-profit` | `CostProfitDashboardScreen` | `CostProfitDashboardHub` |
| `/employees` | `EmployeeManagementScreen` | `EmployeeManagementHub` |
| `/users` | `UserVerificationManagementScreen` | `UserVerificationHub` |
| `/soil` | `SoilFieldOperationsScreen` | `SoilOperationsHub` |
| `/land-leasing` | `LandLeasingManagementScreen` | `LandLeasingHub` |
| `/data` | `DataManagementReportsScreen` | `DataManagementReportsHub` |
| `/data/*` children | `*ManagementScreen` | `*Hub` / `CatalogHub` variants |

**Risk:** CTA richness may exist on unused Hubs but not on live ManagementScreens (or vice versa).

### 4.3 P0 — broken or incomplete UX

#### P0-1 — Dashboard CTAs dead

**File:** `admin/src/features/dashboard/components/AdminOverviewDashboard.tsx`  
Urgent Actions and Quick Admin Actions render as buttons with **no** `Link`, `href`, or `onClick` navigation.

#### P0-2 — Header export / primary CTA dead

**File:** `admin/src/components/layout/AdminHeader.tsx`  
`PAGE_META.exportLabel` drives button labels (e.g. “+ Add Employee”, “+ Add Crop”, “Sync Prices”) but the control is a plain `<button>` with **no** navigation handler. Header search is also non-functional.

#### P0-3 — Employees Add missing on live hub

**File:** `admin/src/features/employees/components/EmployeeManagementScreen.tsx`  
No link to `/employees/add`. Meta/header may promise “+ Add Employee”; unused `EmployeeManagementHub` had an Add CTA.

#### P0-4 — Dynamic detail routes 404

| Live link pattern | Existing page | Gap |
| --- | --- | --- |
| `/soil/bookings/${bookingId}` | Only `ST-2041` | Other IDs → 404 |
| `/land-leasing/leases/${listingId}` | Only `demo` | e.g. `LL-441` → 404 |

Configs hardcode demo IDs (`ST-2041`, `LL-441`) while tables may surface other IDs.

### 4.4 Hub CTA sample (wired destinations that exist)

| Hub (live) | Example destinations | Pages exist? |
| --- | --- | --- |
| Finance | `/finance/failed-payments` | Yes |
| Users | pending-documents, profile/demo, block-confirmation | Yes |
| Soil | pending-assignments, create-task, assign-employee, ST-2041 | Yes (hardcoded detail) |
| Land | pending-approvals, leases/demo | Yes (hardcoded detail) |
| Data reports | all 8 data child hubs | Yes |
| Crop/Soil/Fertilizer/etc. ManagementScreens | add/edit/workflow routes | Yes (68 workflow pages) |

### 4.5 Authoritative navigation board

https://www.figma.com/board/rEq7zHIhxgLCU37SZXkoBt/flowchart-adm  

Supersedes: `HuJjCHY1gPl3pILuPZDy1C`.

Docs: `admin/docs/NAVIGATION_MAP.md`.

---

## 5. Auth, preview, and backend

### 5.1 Preview mode

| Layer | Behavior |
| --- | --- |
| Env | `ADMIN_UI_PREVIEW` / `NEXT_PUBLIC_ADMIN_UI_PREVIEW` (forced off in production) |
| Login | “Continue in UI preview mode” → dashboard without Firebase when preview |
| Middleware / session | Synthetic `preview-admin` / bypass when preview |
| Portal layout | Still calls session helpers; preview session satisfies them |

**Gap:** Google sign-in still needs Firebase if not using preview path. Preview does not set a durable cookie independently of env flags.

### 5.2 Mock mutations

**File:** `admin/src/lib/services/mock-mutations.ts`

| Service | Methods (approx.) | Used by |
| --- | --- | --- |
| `mockEmployeeService` | `createEmployee` | Add / review employee |
| `mockSoilService` | assign, createTask, pushReport, cancelRequest | Soil Batch G / C |
| `mockLandService` | approve, reject, markActive | Land Batch H |
| `mockDataService` | `saveEntity`, `disableEntity` | Data catalogs / AI / language |
| `mockUserService` | `blockUser` | Block confirmation |
| `mockPaymentService` | `retryPayment` | Finance; **misused** for send-test |

**Real Firestore / Functions writes in UI path:** none (by design for this phase).

### 5.3 Config defects (P1)

| Issue | Where |
| --- | --- |
| `sendTestNotification` calls `mockPaymentService.retryPayment("test")` | `batch56Configs.ts` |
| Confirm screens with **no** `mutate` (navigate only) | `reviewSoilChanges`, `duplicateFertilizerRule`, `disableWeatherRule`, `aiRulesApprove`, `languageMarkReviewed` |
| Crop add jumps straight to hub (no dedicated success screen) | `addNewCrop.successHref` → `/data/crops` |

---

## 6. Dead / redundant code

| Item | Path | Notes |
| --- | --- | --- |
| `WorkflowScreenView.tsx` | `features/workflows/WorkflowScreenView.tsx` | ~1000+ lines; **0 imports** |
| Most `*Hub.tsx` | `features/**/components/*Hub.tsx` | Superseded by ManagementScreens on pages |
| Older draft plans | `docs/visual-recovery/BATCH_5_6_*.md` | Planning leftovers; TRACKER is source of truth |

Safe cleanup candidates after confirming no external imports.

---

## 7. What is complete (checklist)

- [x] All 86 navigable ledger screens have routes  
- [x] Batches C–H no longer render via `WorkflowScreenView` in `page.tsx`  
- [x] `NAV_CONFIG` covers hub IA  
- [x] `PAGE_META` / workflow meta for hubs + 68 workflows  
- [x] Typed mock mutation interfaces for workflow actions  
- [x] Preview mode for local UI without real login  
- [x] Visual Batches 1–3 reference captures + local validate reports exist  
- [x] Visual Batch 4 custom screens implemented  
- [x] Visual Batches 5–9 dedicated screen files + configs implemented  
- [x] Docs: `SCREEN_LEDGER`, `TRACKER`, `VISUAL_QA`, `NAVIGATION_MAP` updated through Batch 9  

---

## 8. What is missing (checklist)

### 8.1 Product / UX (P0) — Navigation Repair Batch **DONE** (2026-07-26)

- [x] Dashboard urgent + quick actions navigate per FigJam  
- [x] Header primary/export buttons navigate via `primaryHref`  
- [x] Employees live hub “Add Employee” CTA  
- [x] Soil booking detail dynamic `[bookingId]`  
- [x] Land lease detail dynamic `[listingId]`  

### 8.2 Visual recovery (P1)

- [ ] Rework Batches 1–3 to pass &lt;3% perceptual gate  
- [ ] Export / fetch Figma reference PNGs **028+**  
- [ ] Download `figma-assets/<slug>/` for Batch 5–9 screens  
- [ ] Run capture + validate for Batch 4 (custom) then 5–9  
- [ ] Spot-check / upgrade high-traffic Batch 5–9 screens off thin templates if far from Figma  

### 8.3 Data / mocks (P1)

- [ ] Fix `sendTestNotification` mock to a notification/data service  
- [ ] Add `mutate` (or explicit no-op with comment) on five confirm screens  

### 8.4 Cleanup (P2)

- [ ] Remove or archive unused `*Hub.tsx` vs document as alternate design layer  
- [ ] Delete or quarantine dead `WorkflowScreenView.tsx`  
- [ ] Wire or remove header search  
- [ ] Complete `asset-manifest.json` beyond login/dashboard (if used)  
- [ ] Backend: Cloud Functions / Firestore (explicitly out of frontend-first scope)  

### 8.5 Non-gaps

- [x] Visual Batches 10–11 — **not missing screens**; ledger/manifest exhausted  
- [x] Firebase reconnect — deferred by product decision  

---

## 9. Recommended work order

1. ~~**Fix P0 UX wiring**~~ — **DONE** (Navigation Repair Batch, 2026-07-26).  
2. **Visual Batch 4 gate** — capture/diff/overlay for the 9 custom screens (highest fidelity investment).  
3. **Figma refs + assets for 028+** — unblock Batches 5–9 QA.  
4. **Spot-check Batch 5–9** vs Figma; upgrade worst offenders to custom layouts.  
5. **Rework Batches 1–3 hubs** to PASS.  
6. **Cleanup** — dead Hub / WorkflowScreenView; fix send-test mock.  
7. **Backend phase** — only after UI gate policy is agreed.

---

## 10. Key document index

| Doc | Path |
| --- | --- |
| Screen ledger | `admin/docs/SCREEN_LEDGER.md` |
| Visual tracker | `admin/docs/visual-recovery/TRACKER.md` |
| Visual QA notes | `admin/docs/VISUAL_QA.md` |
| Navigation map | `admin/docs/NAVIGATION_MAP.md` |
| Figma screen manifest | `adminportal/figma-screen-manifest.json` |
| Auth / RBAC | `admin/docs/AUTH_AND_RBAC.md` |
| This report | `admin/docs/FRONTEND_GAP_AUDIT_REPORT.md` |

Interactive summary canvas (optional):  
`C:\Users\HP\.cursor\projects\c-Users-HP-Documents-kisanSangam-App\canvases\admin-frontend-gap-audit.canvas.tsx`

---

## 11. Summary statistics

| Metric | Value |
| --- | --- |
| Navigable screens | 86 |
| Portal + auth pages (approx.) | 88 `page.tsx` |
| `WorkflowScreenView` in app routes | 0 |
| Screens DIFF_REVIEW | 18 |
| Screens IMPLEMENTED without pixel QA | 68 |
| Reference PNGs | 27 / 86 |
| Asset folders | 28 |
| Unused Hub components | ~15 of 17 |
| Mock mutation modules | 6 |
| Real Firestore UI writes | 0 |
| Remaining Figma navigable batches after 9 | 0 |

---

*End of report.*
