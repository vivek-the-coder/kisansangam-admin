# Visual Batch 5 & 6 — Implementation Plan

**Created:** 26 July 2026  
**Status:** Approved for execution  
**Scope:** 32 screens (Batch 5 = 18, Batch 6 = 14)  
**Context:** Frontend-first visual recovery with dedicated screen components

---

## Executive Summary

This plan covers the implementation of Visual Batch 5 (SCREEN_LEDGER Batch D) and Visual Batch 6 (SCREEN_LEDGER Batch E), totaling 32 workflow screens currently stubbed on `WorkflowScreenView`. Following the Batch 4 pattern, each screen will receive a dedicated component with Figma-accurate design, mock mutation services, and proper navigation wiring.

**Core principle:** Quality over speed — no generic templates, but leverage shared primitives and domain-grouped implementation waves for efficiency.

---

## 1. Recommended Approach

### 1.1 Wave Strategy (Domain-Grouped)

Implement in 5 parallelizable waves by domain:

**Wave 1: Crop Database (5 screens)**
- Add, edit, disable workflows for crops
- Domain: `/data/crops`
- Indices: 028, 035, 036 + employee review/success (033–034)

**Wave 2: Soil Database (6 screens)**
- Add, edit, review, save workflows for soil types
- Domain: `/data/soil`
- Indices: 029, 037–040
- **Note:** Slug collision — index 040 soil "desktop-save-confirmation" vs index 043 fertilizer same slug

**Wave 3: Fertilizer (6 screens)**
- Add, edit, crop guide, duplicate, disable, save
- Domain: `/data/fertilizer`
- Indices: 030, 041–045

**Wave 4: Notifications & Language (4 screens)**
- Add/edit workflows for templates and content
- Domains: `/data/notifications`, `/data/language`
- Indices: 031, 032, 057, 058, 062

**Wave 5: Market & Weather (11 screens)**
- Market: edit, alerts, history, success (046–050)
- Weather: add, edit, test, preview, disable, success (051–056)
- Domains: `/data/market-prices`, `/data/weather-alerts`
- Indices: 046–056

### 1.2 Shared Primitives (Extract Once, Reuse Across Waves)

Create reusable UI primitives under `@/components/workflow/`:

1. **FormPrimitives.tsx**
   - `Label` (with required asterisk)
   - `TextInput` / `TextArea`
   - `SelectInput` (with chevron)
   - `CheckboxGroup` / `RadioGroup`
   - `DatePicker` (styled input + calendar icon)
   - `FileUpload` (drag-drop or click)

2. **ConfirmPrimitives.tsx**
   - `ConfirmCard` (warning icon, title, message, action buttons)
   - `ReviewSection` (label-value pairs for confirmation screens)
   - `ChangesDiff` (before/after comparison for edit reviews)

3. **SuccessPrimitives.tsx**
   - `SuccessCard` (checkmark icon, title, message, CTAs)
   - `NextStepsCard` (recommended actions post-success)

4. **Icons.tsx** (Extend existing)
   - Add missing icons from Batch 5/6 (e.g., alert-triangle, check-circle, x-circle)
   - Centralize to avoid per-screen SVG duplication

**Rationale:** Balance between fully unique screens (avoiding WorkflowScreenView generics) and practical code reuse. Each screen component remains dedicated but composes from shared building blocks.

---

## 2. File & Component Naming Convention

### 2.1 Component Structure

**Pattern:**
```
admin/src/features/{domain}/components/{ScreenName}Screen.tsx
```

**Examples:**
- `features/data/components/AddNewCropScreen.tsx` (index 028)
- `features/data/components/EditCropDetailsScreen.tsx` (index 035)
- `features/data/components/DisableCropConfirmationScreen.tsx` (index 036)
- `features/data/components/EditSoilRuleScreen.tsx` (index 037)
- `features/data/components/AddNewFertilizerRuleScreen.tsx` (index 030)
- `features/data/components/EditMarketPriceScreen.tsx` (index 046)
- `features/data/components/AddWeatherAlertRuleScreen.tsx` (index 051)
- `features/data/components/EditNotificationTemplateScreen.tsx` (index 057)
- `features/data/components/AddLanguageContentScreen.tsx` (index 032)
- `features/employees/components/ReviewConfirmEmployeeScreen.tsx` (index 033)
- `features/employees/components/EmployeeAddedSuccessScreen.tsx` (index 034)

### 2.2 Route Page Files

**Pattern:**
```
admin/src/app/(portal)/{path}/page.tsx
```

**Structure:**
```tsx
import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { ScreenNameScreen } from "@/features/{domain}/components/ScreenNameScreen";

export default async function PageName() {
  await assertPortalRouteAccess("{route}");
  return <ScreenNameScreen />;
}
```

### 2.3 Asset Folder Naming

**Pattern:**
```
admin/public/figma-assets/{slug}/
```

**Critical: Handle Slug Collisions**

Two screens share slug `desktop-save-confirmation`:
- **Index 040** (node `21:564`) — Soil save confirmation → `/data/soil/save-confirmation`
- **Index 043** (node `28:6`) — Fertilizer save confirmation → `/data/fertilizer/save-confirmation`

**Resolution:**
- Soil assets: `public/figma-assets/soil-save-confirmation/`
- Fertilizer assets: `public/figma-assets/fertilizer-save-confirmation/`

All other slugs from `figma-screen-manifest.json` are unique.

---

## 3. Asset & Reference Capture Steps

### 3.1 Figma Asset Extraction Protocol

For each screen (indices 028–045, 046–058, 062):

**Step 1: MCP Tool Calls**
```typescript
// 1. Get design context
get_design_context({ nodeId: "10:11", includeChildren: true })

// 2. Capture reference screenshot
get_screenshot({ nodeId: "10:11", format: "png", width: 1440 })

// 3. Download assets
download_assets({ nodeId: "10:11", format: "svg" })
```

**Step 2: Organize Assets**
```bash
admin/
├── public/
│   └── figma-assets/
│       ├── add-new-crop/
│       │   ├── icon-upload.svg
│       │   ├── icon-calendar.svg
│       │   └── ...
│       ├── edit-crop-details/
│       └── ...
└── docs/
    └── visual-recovery/
        └── references/
            ├── 028-add-new-crop.png
            ├── 029-add-new-soil-type.png
            └── ...
```

**Step 3: Asset Manifest**
Update `docs/visual-recovery/ASSET_MANIFEST.md`:
```markdown
| Index | Slug | Node | Asset Count | SVG | PNG | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| 028 | add-new-crop | 10:11 | 12 | 11 | 1 | Calendar, upload icons |
```

### 3.2 Figma MCP Fallback Strategy

**If Figma MCP is unavailable:**
1. **Shell icon reuse:** Check existing `public/figma-assets/*/` for similar icons (e.g., calendar, chevron-down, upload-cloud)
2. **Thin asset packs:** Create minimal `{slug}/` with 2–3 critical assets only
3. **Defer full extraction:** Mark screen as `IMPLEMENTED_THIN_ASSETS` in TRACKER
4. **Full pass later:** Schedule batch asset extraction when MCP is stable

**Do NOT:**
- Use placeholder emojis
- Use random icon libraries
- Leave expiring `figma.com/api/mcp/asset/...` URLs in code

---

## 4. Navigation Preservation Checklist

### 4.1 Route Registration

**Verify in `workflow-routes.ts`:**
- [ ] Route path matches FigJam flowchart (`rEq7zHIhxgLCU37SZXkoBt`)
- [ ] `permissionRoute` matches parent hub
- [ ] `parent` field correctly points to hub route
- [ ] `kind` accurately reflects screen type (form/confirm/success/preview)

### 4.2 WorkflowBackBar Integration

**Every screen MUST include:**
```tsx
<WorkflowBackBar 
  href="{parentHub}" 
  label="Back to {Hub Name}"
/>
```

**Examples:**
- Crop screens → `href="/data/crops"`
- Soil screens → `href="/data/soil"`
- Weather screens → `href="/data/weather-alerts"`
- Market screens → `href="/data/market-prices"`

### 4.3 Success/Cancel Navigation

**Success screens:**
- Primary CTA → Parent hub (e.g., "Back to Crops")
- Secondary CTA → Add another / View detail (if applicable)

**Confirm/Preview screens:**
- Cancel button → Previous step (form or list)
- Back button → Previous step

### 4.4 Hub CTA Wiring

**Verify hub screens link to Batch 5/6 routes:**

Example for `CropDatabaseManagementScreen.tsx`:
```tsx
<Link href="/data/crops/add">+ Add New Crop</Link>
<Link href="/data/crops/edit/demo">Edit</Link>
<Link href="/data/crops/disable-confirm">Disable</Link>
```

---

## 5. Mock Service Architecture

### 5.1 Mock Mutation Services

**Extend `lib/services/mock-mutations.ts`:**

```typescript
// Crop mutations
export const mockCropService = {
  async addCrop(data: NewCropFormData): Promise<{ id: string }> {
    await simulateDelay();
    console.log("[MOCK] Adding crop:", data);
    return { id: `CROP-${Date.now()}` };
  },
  
  async updateCrop(id: string, data: CropFormData): Promise<void> {
    await simulateDelay();
    console.log("[MOCK] Updating crop:", id, data);
  },
  
  async disableCrop(id: string, reason: string): Promise<void> {
    await simulateDelay();
    console.log("[MOCK] Disabling crop:", id, reason);
  },
};

// Soil mutations
export const mockSoilService = { /* ... */ };

// Fertilizer mutations
export const mockFertilizerService = { /* ... */ };

// Market mutations
export const mockMarketService = { /* ... */ };

// Weather mutations
export const mockWeatherService = { /* ... */ };

// Notification mutations
export const mockNotificationService = { /* ... */ };

// Language mutations
export const mockLanguageService = { /* ... */ };
```

### 5.2 Form State Management

**Per-screen approach (following AddEmployeeFormScreen pattern):**
```tsx
type FormState = {
  // Form fields
};

const INITIAL: FormState = {
  // Figma-aligned default values
};

function ScreenNameScreen() {
  const [form, setForm] = useState(INITIAL);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      await mockService.action(form);
      router.push("/success-route");
    });
  };
  
  return (/* ... */);
}
```

### 5.3 Data Mocking

**For edit/detail screens:**
```tsx
const MOCK_CROP = {
  id: "CROP-2041",
  name: "Wheat (Gehun)",
  scientificName: "Triticum aestivum",
  season: ["Rabi"],
  duration: 120,
  // ... Figma-aligned mock data
};
```

Store in `/lib/mock-data/{domain}.ts` if reused across multiple screens.

---

## 6. Docs Update Checklist

### 6.1 SCREEN_LEDGER.md

**Update Batch D & E status:**
```markdown
### Batch D — create and edit workflows (18)

| Route | Node | Status |
| --- | --- | --- |
| `/data/crops/add` | `10:11` | IMPLEMENTED |
| `/data/soil/add` | `10:209` | IMPLEMENTED |
...
```

### 6.2 TRACKER.md

**Add Visual Batch 5 & 6 sections:**
```markdown
## Visual Batch 5 — Batch D workflows (IMPLEMENTED)

| Index | Slug | Node | Route | Component | Assets | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 028 | add-new-crop | 10:11 | /data/crops/add | AddNewCropScreen | 12 | IMPLEMENTED |
...

## Visual Batch 6 — Batch E workflows (IMPLEMENTED)

| Index | Slug | Node | Route | Component | Assets | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 046 | edit-price | 31:504 | /data/market-prices/edit | EditMarketPriceScreen | 8 | IMPLEMENTED |
...
```

### 6.3 NAVIGATION_MAP.md

**Add workflow paths:**
```markdown
### Crop Database
- `/data/crops` → + Add New Crop → `/data/crops/add`
- `/data/crops` → Edit → `/data/crops/edit/demo`
- Edit screen → Save → `/data/crops` (via success)
- Edit screen → Disable → `/data/crops/disable-confirm`

### Soil Database
...
```

### 6.4 VISUAL_QA.md

**For each screen (if pixel verification run):**
```markdown
### 028 — add-new-crop

- Reference: `references/028-add-new-crop.png` (1440×1200)
- Comparison: `comparisons/028-comparison.png`
- Perceptual diff: X.X%
- Status: PASS / DIFF_REVIEW
- Notes: [Any deviations or blockers]
```

### 6.5 ASSET_MANIFEST.md

**Track all extracted assets:**
```markdown
| Index | Slug | Node | Path | Asset Count | Notes |
| --- | --- | --- | --- | --- | --- |
| 028 | add-new-crop | 10:11 | figma-assets/add-new-crop | 12 | Full extraction |
| 029 | add-new-soil-type | 10:209 | figma-assets/add-new-soil-type | 8 | Shell icons reused |
```

---

## 7. Explicit Non-Goals

**Out of scope for Batches 5 & 6:**

1. **No Batch F/G/H implementation** — AI rules, language workflows, soil field ops, land leasing remain on `WorkflowScreenView`
2. **No pixel verification unless explicitly requested** — Status = `IMPLEMENTED` by default; strict 1440px diff gate is optional
3. **No Firebase/Firestore connection** — All mutations remain mock-only via `mock-mutations.ts`
4. **No Cloud Functions** — No server action wiring
5. **No Storage integration** — File uploads remain client-only previews
6. **No automated visual regression** — Manual PNG comparison only if user requests
7. **No WorkflowScreenView removal** — Generic renderer preserved for Batches F–H

---

## 8. Risk Mitigation — Quality at Scale

### 8.1 Problem: 32 Screens Volume Risk

**Challenge:** How to maintain Figma accuracy without reverting to generic templates?

**Solution: 3-Tier Review Process**

#### Tier 1: Self-Review (Per Screen)
- [ ] Component compiles without errors
- [ ] Route accessible in browser at 1440px width
- [ ] WorkflowBackBar returns to correct parent
- [ ] Mock mutation logs to console
- [ ] All critical assets rendered (no broken images)
- [ ] Form validation prevents empty submits

#### Tier 2: Wave Review (Per Domain)
- [ ] Navigation chain works (hub → form → confirm → success → hub)
- [ ] Shared primitives used consistently
- [ ] Asset folders organized correctly
- [ ] Mock services namespaced properly
- [ ] No console errors in browser DevTools

#### Tier 3: Batch QA (Optional, User-Triggered)
- [ ] Capture 1440px PNG of live page
- [ ] Compare against Figma reference (perceptual diff)
- [ ] Log results in `VISUAL_QA.md`
- [ ] Mark `PASS` or `DIFF_REVIEW`

### 8.2 Problem: Asset Extraction Bottleneck

**Challenge:** Figma MCP may be unavailable; 32 screens = high API call volume

**Solution: Staged Asset Strategy**

1. **Critical pass:** Extract 1–2 unique assets per screen (main action icon, hero graphic)
2. **Shell reuse:** Copy common icons (calendar, chevron, upload) from existing Batch 4 folders
3. **Deferred full pass:** Mark screens as `IMPLEMENTED_THIN_ASSETS`; batch-extract when MCP stable
4. **Fallback:** If MCP completely unavailable, use SVG paths from Batch 1–4 closest matches

### 8.3 Problem: Naming Collisions

**Challenge:** Slug `desktop-save-confirmation` used by both soil (21:564) and fertilizer (28:6)

**Solution: Domain-Prefixed Assets**
- `public/figma-assets/soil-save-confirmation/`
- `public/figma-assets/fertilizer-save-confirmation/`

Update component constant:
```tsx
const ASSET = "/figma-assets/soil-save-confirmation";
```

### 8.4 Problem: State Management Drift

**Challenge:** 32 forms = high risk of inconsistent validation/submission patterns

**Solution: Form Hook Abstraction**

Create `lib/hooks/useWorkflowForm.ts`:
```tsx
export function useWorkflowForm<T>(
  initial: T,
  onSubmit: (data: T) => Promise<void>,
  successRoute: string
) {
  const [form, setForm] = useState(initial);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      await onSubmit(form);
      router.push(successRoute);
    });
  };
  
  return { form, setForm, isPending, handleSubmit };
}
```

**Usage:**
```tsx
function AddNewCropScreen() {
  const { form, setForm, isPending, handleSubmit } = useWorkflowForm(
    INITIAL_CROP_FORM,
    mockCropService.addCrop,
    "/data/crops"
  );
  
  return (/* ... */);
}
```

---

## 9. Implementation Sequence

### Phase 1: Foundation (Days 1–2)

1. **Extract shared primitives** (FormPrimitives, ConfirmPrimitives, SuccessPrimitives)
2. **Create useWorkflowForm hook**
3. **Extend mock-mutations.ts** with service stubs for all domains
4. **Resolve asset slug collision** (soil vs fertilizer save-confirmation)

### Phase 2: Wave 1 — Crops (Days 3–4)

5 screens: add (028), edit (035), disable (036), review (033), success (034)

### Phase 3: Wave 2 — Soil (Days 5–6)

6 screens: add (029), edit (037), add-mapping (038), review (039), save (040)

### Phase 4: Wave 3 — Fertilizer (Days 7–8)

6 screens: add (030), edit (041), crop-guide (042), save (043), duplicate (044), disable (045)

### Phase 5: Wave 4 — Notifications & Language (Days 9–10)

4 screens: notif add (031), notif edit (057), lang add (032), send-test (062)

### Phase 6: Wave 5 — Market & Weather (Days 11–13)

11 screens: market (046–050), weather (051–056)

### Phase 7: Docs & QA (Days 14–15)

- Update SCREEN_LEDGER, TRACKER, NAVIGATION_MAP, VISUAL_QA
- Tier 1 & 2 reviews complete
- Optional: Tier 3 pixel verification if user requests

---

## 10. Screen Inventory Detail

### Visual Batch 5 (SCREEN_LEDGER Batch D) — 18 screens

| Index | Node | Slug | Route | Domain | Kind |
| --- | --- | --- | --- | --- | --- |
| 028 | 10:11 | add-new-crop | /data/crops/add | crops | form |
| 029 | 10:209 | add-new-soil-type | /data/soil/add | soil | form |
| 030 | 10:399 | add-new-fertilizer-rule | /data/fertilizer/add | fertilizer | form |
| 031 | 10:973 | add-new-notification-template | /data/notifications/add | notifications | form |
| 032 | 10:1160 | add-new-language-content | /data/language/add | language | form |
| 033 | 11:4 | review-confirm-employee | /employees/review-confirm | employees | confirm |
| 034 | 11:364 | employee-added-success | /employees/added-success | employees | success |
| 035 | 11:505 | edit-crop-details | /data/crops/edit/demo | crops | form |
| 036 | 11:867 | disable-crop-confirmation | /data/crops/disable-confirm | crops | confirm |
| 037 | 21:278 | desktop-edit-soil-rule | /data/soil/edit-rule | soil | form |
| 038 | 21:372 | desktop-add-crop-mapping | /data/soil/add-crop-mapping | soil | form |
| 039 | 21:466 | desktop-review-changes | /data/soil/review-changes | soil | confirm |
| 040 | 21:564 | desktop-save-confirmation | /data/soil/save-confirmation | soil | confirm |
| 041 | 27:5 | desktop-edit-rule | /data/fertilizer/edit | fertilizer | form |
| 042 | 27:134 | desktop-crop-guide | /data/fertilizer/crop-guide | fertilizer | preview |
| 043 | 28:6 | desktop-save-confirmation | /data/fertilizer/save-confirmation | fertilizer | confirm |
| 044 | 28:81 | desktop-duplicate-rule | /data/fertilizer/duplicate | fertilizer | confirm |
| 045 | 28:181 | desktop-disable-rule | /data/fertilizer/disable | fertilizer | confirm |

### Visual Batch 6 (SCREEN_LEDGER Batch E) — 14 screens

| Index | Node | Slug | Route | Domain | Kind |
| --- | --- | --- | --- | --- | --- |
| 046 | 31:504 | edit-price | /data/market-prices/edit | market | form |
| 047 | 31:661 | generate-price-alert | /data/market-prices/generate-alert | market | form |
| 048 | 31:878 | view-history | /data/market-prices/history | market | preview |
| 049 | 34:4 | update-price-success | /data/market-prices/update-success | market | success |
| 050 | 34:117 | send-alert-success | /data/market-prices/alert-success | market | success |
| 051 | 34:248 | add-alert-rule | /data/weather-alerts/add | weather | form |
| 052 | 35:290 | edit-rule-page | /data/weather-alerts/edit | weather | form |
| 053 | 35:421 | test-alert-page | /data/weather-alerts/test | weather | form |
| 054 | 35:524 | message-preview-page | /data/weather-alerts/message-preview | weather | preview |
| 055 | 35:617 | disable-rule-page | /data/weather-alerts/disable | weather | confirm |
| 056 | 36:4 | save-changes-success | /data/weather-alerts/save-success | weather | success |
| 057 | 36:111 | edit-template | /data/notifications/edit | notifications | form |
| 058 | 36:301 | preview-message | /data/notifications/preview | notifications | preview |
| 062 | 36:500 | send-test | /data/notifications/send-test | notifications | form |

---

## 11. Success Criteria

**Batch 5 & 6 are complete when:**

1. [ ] All 32 routes accessible in browser at `/data/*` and `/employees/*`
2. [ ] Every screen uses dedicated `*Screen.tsx` component (no WorkflowScreenView)
3. [ ] WorkflowBackBar returns to correct parent hub
4. [ ] Mock mutations log to console with typed data
5. [ ] No broken image assets (shell reuse acceptable if MCP unavailable)
6. [ ] Navigation chains work: hub → form → confirm → success → hub
7. [ ] Docs updated: SCREEN_LEDGER, TRACKER, NAVIGATION_MAP
8. [ ] Tier 1 & 2 reviews passed (Tier 3 pixel verification optional)
9. [ ] Asset folders organized under `figma-assets/{slug}/`
10. [ ] No TypeScript errors, no console errors

---

## 12. Rollback Plan

**If Batch 5/6 must be paused:**

1. Preserve completed screens (do not revert to WorkflowScreenView)
2. Mark incomplete screens as `BLOCKED` in TRACKER
3. Document blocker reason in TRACKER notes column
4. Keep asset folders committed (partial extraction acceptable)
5. Resume from last completed wave

**Partial completion is acceptable** — e.g., Waves 1–3 done, Waves 4–5 deferred.

---

## 13. Contact & Approvals

**Prepared by:** Agent (Cursor)  
**Approved by:** User  
**Questions:** Refer to `docs/KISANSANGAM_FULL_PROJECT_REPORT.md` or FigJam board  

**FigJam navigation authority:**  
https://www.figma.com/board/rEq7zHIhxgLCU37SZXkoBt/flowchart-adm

---

## Appendix A: Quick Reference Links

- **Figma file:** `4WqEjyLvu1qhuXtAG66wtE`
- **Screen manifest:** `adminportal/figma-screen-manifest.json`
- **Navigation map:** `admin/docs/NAVIGATION_MAP.md`
- **Screen ledger:** `admin/docs/SCREEN_LEDGER.md`
- **Tracker:** `admin/docs/visual-recovery/TRACKER.md`
- **Visual QA:** `admin/docs/VISUAL_QA.md`
- **Batch 4 example:** `features/employees/components/AddEmployeeFormScreen.tsx`
- **Mock services:** `lib/services/mock-mutations.ts`
- **Workflow routes:** `lib/navigation/workflow-routes.ts`

---

## Appendix B: Asset Extraction Commands

**For each screen:**
```bash
# Via Figma MCP
get_design_context nodeId="10:11"
get_screenshot nodeId="10:11" width=1440
download_assets nodeId="10:11" format="svg"

# Organize
mkdir -p admin/public/figma-assets/{slug}
mv downloads/*.svg admin/public/figma-assets/{slug}/

# Reference
mkdir -p admin/docs/visual-recovery/references
mv screenshot.png admin/docs/visual-recovery/references/{index}-{slug}.png
```

---

**End of Plan**
