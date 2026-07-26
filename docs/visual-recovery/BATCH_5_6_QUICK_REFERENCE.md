# Batch 5 & 6 — Quick Implementation Reference

**Companion to:** `BATCH_5_6_IMPLEMENTATION_PLAN.md`  
**Purpose:** Copy-paste reference for file paths, component names, and routes

---

## Wave 1: Crop Database (5 screens)

### 028 — Add New Crop
- **Component:** `admin/src/features/data/components/AddNewCropScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/crops/add/page.tsx`
- **Route:** `/data/crops/add`
- **Node:** `10:11`
- **Assets:** `admin/public/figma-assets/add-new-crop/`
- **Reference:** `admin/docs/visual-recovery/references/028-add-new-crop.png`
- **Mock service:** `mockCropService.addCrop()`
- **Back to:** `/data/crops`

### 035 — Edit Crop Details
- **Component:** `admin/src/features/data/components/EditCropDetailsScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/crops/edit/[id]/page.tsx`
- **Route:** `/data/crops/edit/demo`
- **Node:** `11:505`
- **Assets:** `admin/public/figma-assets/edit-crop-details/`
- **Reference:** `admin/docs/visual-recovery/references/035-edit-crop-details.png`
- **Mock service:** `mockCropService.updateCrop()`
- **Back to:** `/data/crops`

### 036 — Disable Crop Confirmation
- **Component:** `admin/src/features/data/components/DisableCropConfirmationScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/crops/disable-confirm/page.tsx`
- **Route:** `/data/crops/disable-confirm`
- **Node:** `11:867`
- **Assets:** `admin/public/figma-assets/disable-crop-confirmation/`
- **Reference:** `admin/docs/visual-recovery/references/036-disable-crop-confirmation.png`
- **Mock service:** `mockCropService.disableCrop()`
- **Back to:** `/data/crops`

### 033 — Review Confirm Employee
- **Component:** `admin/src/features/employees/components/ReviewConfirmEmployeeScreen.tsx`
- **Page:** `admin/src/app/(portal)/employees/review-confirm/page.tsx`
- **Route:** `/employees/review-confirm`
- **Node:** `11:4`
- **Assets:** `admin/public/figma-assets/review-confirm-employee/`
- **Reference:** `admin/docs/visual-recovery/references/033-review-confirm-employee.png`
- **Mock service:** `mockEmployeeService.confirmEmployee()`
- **Back to:** `/employees/add`
- **Success to:** `/employees/added-success`

### 034 — Employee Added Success
- **Component:** `admin/src/features/employees/components/EmployeeAddedSuccessScreen.tsx`
- **Page:** `admin/src/app/(portal)/employees/added-success/page.tsx`
- **Route:** `/employees/added-success`
- **Node:** `11:364`
- **Assets:** `admin/public/figma-assets/employee-added-success/`
- **Reference:** `admin/docs/visual-recovery/references/034-employee-added-success.png`
- **Primary CTA:** `/employees`
- **Secondary CTA:** `/employees/add` (Add Another)

---

## Wave 2: Soil Database (6 screens)

### 029 — Add New Soil Type
- **Component:** `admin/src/features/data/components/AddNewSoilTypeScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/soil/add/page.tsx`
- **Route:** `/data/soil/add`
- **Node:** `10:209`
- **Assets:** `admin/public/figma-assets/add-new-soil-type/`
- **Reference:** `admin/docs/visual-recovery/references/029-add-new-soil-type.png`
- **Mock service:** `mockSoilService.addSoilType()`
- **Back to:** `/data/soil`

### 037 — Edit Soil Rule
- **Component:** `admin/src/features/data/components/EditSoilRuleScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/soil/edit-rule/page.tsx`
- **Route:** `/data/soil/edit-rule`
- **Node:** `21:278`
- **Assets:** `admin/public/figma-assets/desktop-edit-soil-rule/`
- **Reference:** `admin/docs/visual-recovery/references/037-desktop-edit-soil-rule.png`
- **Mock service:** `mockSoilService.editRule()`
- **Back to:** `/data/soil`

### 038 — Add Crop Mapping
- **Component:** `admin/src/features/data/components/AddCropMappingSoilScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/soil/add-crop-mapping/page.tsx`
- **Route:** `/data/soil/add-crop-mapping`
- **Node:** `21:372`
- **Assets:** `admin/public/figma-assets/desktop-add-crop-mapping/`
- **Reference:** `admin/docs/visual-recovery/references/038-desktop-add-crop-mapping.png`
- **Mock service:** `mockSoilService.addCropMapping()`
- **Back to:** `/data/soil`

### 039 — Review Changes (Soil)
- **Component:** `admin/src/features/data/components/ReviewSoilChangesScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/soil/review-changes/page.tsx`
- **Route:** `/data/soil/review-changes`
- **Node:** `21:466`
- **Assets:** `admin/public/figma-assets/desktop-review-changes/`
- **Reference:** `admin/docs/visual-recovery/references/039-desktop-review-changes.png`
- **Back to:** `/data/soil/edit-rule` or `/data/soil/add-crop-mapping`
- **Confirm to:** `/data/soil/save-confirmation`

### 040 — Save Confirmation (Soil)
- **Component:** `admin/src/features/data/components/SoilSaveConfirmationScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/soil/save-confirmation/page.tsx`
- **Route:** `/data/soil/save-confirmation`
- **Node:** `21:564`
- **Assets:** `admin/public/figma-assets/soil-save-confirmation/` ⚠️ **COLLISION RESOLVED**
- **Reference:** `admin/docs/visual-recovery/references/040-soil-save-confirmation.png`
- **Primary CTA:** `/data/soil`

---

## Wave 3: Fertilizer (6 screens)

### 030 — Add New Fertilizer Rule
- **Component:** `admin/src/features/data/components/AddNewFertilizerRuleScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/fertilizer/add/page.tsx`
- **Route:** `/data/fertilizer/add`
- **Node:** `10:399`
- **Assets:** `admin/public/figma-assets/add-new-fertilizer-rule/`
- **Reference:** `admin/docs/visual-recovery/references/030-add-new-fertilizer-rule.png`
- **Mock service:** `mockFertilizerService.addRule()`
- **Back to:** `/data/fertilizer`

### 041 — Edit Fertilizer Rule
- **Component:** `admin/src/features/data/components/EditFertilizerRuleScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/fertilizer/edit/page.tsx`
- **Route:** `/data/fertilizer/edit`
- **Node:** `27:5`
- **Assets:** `admin/public/figma-assets/desktop-edit-rule/`
- **Reference:** `admin/docs/visual-recovery/references/041-desktop-edit-rule.png`
- **Mock service:** `mockFertilizerService.editRule()`
- **Back to:** `/data/fertilizer`

### 042 — Fertilizer Crop Guide
- **Component:** `admin/src/features/data/components/FertilizerCropGuideScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/fertilizer/crop-guide/page.tsx`
- **Route:** `/data/fertilizer/crop-guide`
- **Node:** `27:134`
- **Assets:** `admin/public/figma-assets/desktop-crop-guide/`
- **Reference:** `admin/docs/visual-recovery/references/042-desktop-crop-guide.png`
- **Back to:** `/data/fertilizer`

### 043 — Save Confirmation (Fertilizer)
- **Component:** `admin/src/features/data/components/FertilizerSaveConfirmationScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/fertilizer/save-confirmation/page.tsx`
- **Route:** `/data/fertilizer/save-confirmation`
- **Node:** `28:6`
- **Assets:** `admin/public/figma-assets/fertilizer-save-confirmation/` ⚠️ **COLLISION RESOLVED**
- **Reference:** `admin/docs/visual-recovery/references/043-fertilizer-save-confirmation.png`
- **Primary CTA:** `/data/fertilizer`

### 044 — Duplicate Fertilizer Rule
- **Component:** `admin/src/features/data/components/DuplicateFertilizerRuleScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/fertilizer/duplicate/page.tsx`
- **Route:** `/data/fertilizer/duplicate`
- **Node:** `28:81`
- **Assets:** `admin/public/figma-assets/desktop-duplicate-rule/`
- **Reference:** `admin/docs/visual-recovery/references/044-desktop-duplicate-rule.png`
- **Mock service:** `mockFertilizerService.duplicateRule()`
- **Back to:** `/data/fertilizer`

### 045 — Disable Fertilizer Rule
- **Component:** `admin/src/features/data/components/DisableFertilizerRuleScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/fertilizer/disable/page.tsx`
- **Route:** `/data/fertilizer/disable`
- **Node:** `28:181`
- **Assets:** `admin/public/figma-assets/desktop-disable-rule/`
- **Reference:** `admin/docs/visual-recovery/references/045-desktop-disable-rule.png`
- **Mock service:** `mockFertilizerService.disableRule()`
- **Back to:** `/data/fertilizer`

---

## Wave 4: Notifications & Language (4 screens)

### 031 — Add New Notification Template
- **Component:** `admin/src/features/data/components/AddNewNotificationTemplateScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/notifications/add/page.tsx`
- **Route:** `/data/notifications/add`
- **Node:** `10:973`
- **Assets:** `admin/public/figma-assets/add-new-notification-template/`
- **Reference:** `admin/docs/visual-recovery/references/031-add-new-notification-template.png`
- **Mock service:** `mockNotificationService.addTemplate()`
- **Back to:** `/data/notifications`

### 057 — Edit Notification Template
- **Component:** `admin/src/features/data/components/EditNotificationTemplateScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/notifications/edit/page.tsx`
- **Route:** `/data/notifications/edit`
- **Node:** `36:111`
- **Assets:** `admin/public/figma-assets/edit-template/`
- **Reference:** `admin/docs/visual-recovery/references/057-edit-template.png`
- **Mock service:** `mockNotificationService.editTemplate()`
- **Back to:** `/data/notifications`

### 058 — Preview Notification Message
- **Component:** `admin/src/features/data/components/PreviewNotificationMessageScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/notifications/preview/page.tsx`
- **Route:** `/data/notifications/preview`
- **Node:** `36:301`
- **Assets:** `admin/public/figma-assets/preview-message/`
- **Reference:** `admin/docs/visual-recovery/references/058-preview-message.png`
- **Back to:** `/data/notifications/edit`

### 062 — Send Test Notification
- **Component:** `admin/src/features/data/components/SendTestNotificationScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/notifications/send-test/page.tsx`
- **Route:** `/data/notifications/send-test`
- **Node:** `36:500`
- **Assets:** `admin/public/figma-assets/send-test/`
- **Reference:** `admin/docs/visual-recovery/references/062-send-test.png`
- **Mock service:** `mockNotificationService.sendTest()`
- **Back to:** `/data/notifications`

### 032 — Add New Language Content
- **Component:** `admin/src/features/data/components/AddNewLanguageContentScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/language/add/page.tsx`
- **Route:** `/data/language/add`
- **Node:** `10:1160`
- **Assets:** `admin/public/figma-assets/add-new-language-content/`
- **Reference:** `admin/docs/visual-recovery/references/032-add-new-language-content.png`
- **Mock service:** `mockLanguageService.addContent()`
- **Back to:** `/data/language`

---

## Wave 5: Market & Weather (11 screens)

### Market Prices (5 screens)

#### 046 — Edit Market Price
- **Component:** `admin/src/features/data/components/EditMarketPriceScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/market-prices/edit/page.tsx`
- **Route:** `/data/market-prices/edit`
- **Node:** `31:504`
- **Assets:** `admin/public/figma-assets/edit-price/`
- **Reference:** `admin/docs/visual-recovery/references/046-edit-price.png`
- **Mock service:** `mockMarketService.updatePrice()`
- **Back to:** `/data/market-prices`

#### 047 — Generate Price Alert
- **Component:** `admin/src/features/data/components/GeneratePriceAlertScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/market-prices/generate-alert/page.tsx`
- **Route:** `/data/market-prices/generate-alert`
- **Node:** `31:661`
- **Assets:** `admin/public/figma-assets/generate-price-alert/`
- **Reference:** `admin/docs/visual-recovery/references/047-generate-price-alert.png`
- **Mock service:** `mockMarketService.generateAlert()`
- **Back to:** `/data/market-prices`

#### 048 — View Price History
- **Component:** `admin/src/features/data/components/ViewPriceHistoryScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/market-prices/history/page.tsx`
- **Route:** `/data/market-prices/history`
- **Node:** `31:878`
- **Assets:** `admin/public/figma-assets/view-history/`
- **Reference:** `admin/docs/visual-recovery/references/048-view-history.png`
- **Back to:** `/data/market-prices`

#### 049 — Update Price Success
- **Component:** `admin/src/features/data/components/UpdatePriceSuccessScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/market-prices/update-success/page.tsx`
- **Route:** `/data/market-prices/update-success`
- **Node:** `34:4`
- **Assets:** `admin/public/figma-assets/update-price-success/`
- **Reference:** `admin/docs/visual-recovery/references/049-update-price-success.png`
- **Primary CTA:** `/data/market-prices`

#### 050 — Send Alert Success
- **Component:** `admin/src/features/data/components/SendAlertSuccessScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/market-prices/alert-success/page.tsx`
- **Route:** `/data/market-prices/alert-success`
- **Node:** `34:117`
- **Assets:** `admin/public/figma-assets/send-alert-success/`
- **Reference:** `admin/docs/visual-recovery/references/050-send-alert-success.png`
- **Primary CTA:** `/data/market-prices`

### Weather Alerts (6 screens)

#### 051 — Add Weather Alert Rule
- **Component:** `admin/src/features/data/components/AddWeatherAlertRuleScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/weather-alerts/add/page.tsx`
- **Route:** `/data/weather-alerts/add`
- **Node:** `34:248`
- **Assets:** `admin/public/figma-assets/add-alert-rule/`
- **Reference:** `admin/docs/visual-recovery/references/051-add-alert-rule.png`
- **Mock service:** `mockWeatherService.addAlertRule()`
- **Back to:** `/data/weather-alerts`

#### 052 — Edit Weather Alert Rule
- **Component:** `admin/src/features/data/components/EditWeatherAlertRuleScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/weather-alerts/edit/page.tsx`
- **Route:** `/data/weather-alerts/edit`
- **Node:** `35:290`
- **Assets:** `admin/public/figma-assets/edit-rule-page/`
- **Reference:** `admin/docs/visual-recovery/references/052-edit-rule-page.png`
- **Mock service:** `mockWeatherService.editAlertRule()`
- **Back to:** `/data/weather-alerts`

#### 053 — Test Weather Alert
- **Component:** `admin/src/features/data/components/TestWeatherAlertScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/weather-alerts/test/page.tsx`
- **Route:** `/data/weather-alerts/test`
- **Node:** `35:421`
- **Assets:** `admin/public/figma-assets/test-alert-page/`
- **Reference:** `admin/docs/visual-recovery/references/053-test-alert-page.png`
- **Mock service:** `mockWeatherService.testAlert()`
- **Back to:** `/data/weather-alerts`

#### 054 — Weather Alert Message Preview
- **Component:** `admin/src/features/data/components/WeatherAlertMessagePreviewScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/weather-alerts/message-preview/page.tsx`
- **Route:** `/data/weather-alerts/message-preview`
- **Node:** `35:524`
- **Assets:** `admin/public/figma-assets/message-preview-page/`
- **Reference:** `admin/docs/visual-recovery/references/054-message-preview-page.png`
- **Back to:** `/data/weather-alerts/edit`

#### 055 — Disable Weather Alert Rule
- **Component:** `admin/src/features/data/components/DisableWeatherAlertRuleScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/weather-alerts/disable/page.tsx`
- **Route:** `/data/weather-alerts/disable`
- **Node:** `35:617`
- **Assets:** `admin/public/figma-assets/disable-rule-page/`
- **Reference:** `admin/docs/visual-recovery/references/055-disable-rule-page.png`
- **Mock service:** `mockWeatherService.disableAlertRule()`
- **Back to:** `/data/weather-alerts`

#### 056 — Save Weather Alert Success
- **Component:** `admin/src/features/data/components/SaveWeatherAlertSuccessScreen.tsx`
- **Page:** `admin/src/app/(portal)/data/weather-alerts/save-success/page.tsx`
- **Route:** `/data/weather-alerts/save-success`
- **Node:** `36:4`
- **Assets:** `admin/public/figma-assets/save-changes-success/`
- **Reference:** `admin/docs/visual-recovery/references/056-save-changes-success.png`
- **Primary CTA:** `/data/weather-alerts`

---

## Page.tsx Template

```tsx
import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { ScreenNameScreen } from "@/features/{domain}/components/ScreenNameScreen";

export default async function PageName() {
  await assertPortalRouteAccess("{route}");
  return <ScreenNameScreen />;
}
```

---

## Screen Component Template

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { WorkflowBackBar } from "@/components/workflow/WorkflowPrimitives";
import { mockService } from "@/lib/services/mock-mutations";

const ASSET = "/figma-assets/{slug}";

type FormState = {
  // fields
};

const INITIAL: FormState = {
  // Figma-aligned defaults
};

export function ScreenNameScreen() {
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

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      <WorkflowBackBar href="/parent-hub" label="Back to Hub Name" />
      
      <main className="mx-auto max-w-[1200px] p-8">
        <form onSubmit={handleSubmit}>
          {/* Form content */}
          
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.push("/parent-hub")}
              disabled={isPending}
              className="rounded-lg border border-[#d1d5db] bg-white px-6 py-2.5 text-sm font-semibold text-[#374151]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="rounded-lg bg-[#059669] px-6 py-2.5 text-sm font-semibold text-white"
            >
              {isPending ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
```

---

## Mock Service Stubs (lib/services/mock-mutations.ts)

```typescript
// Crop
export const mockCropService = {
  async addCrop(data: any): Promise<{ id: string }> {
    await simulateDelay();
    console.log("[MOCK] Adding crop:", data);
    return { id: `CROP-${Date.now()}` };
  },
  async updateCrop(id: string, data: any): Promise<void> {
    await simulateDelay();
    console.log("[MOCK] Updating crop:", id, data);
  },
  async disableCrop(id: string, reason: string): Promise<void> {
    await simulateDelay();
    console.log("[MOCK] Disabling crop:", id, reason);
  },
};

// Soil
export const mockSoilService = {
  async addSoilType(data: any): Promise<{ id: string }> { /* ... */ },
  async editRule(id: string, data: any): Promise<void> { /* ... */ },
  async addCropMapping(data: any): Promise<void> { /* ... */ },
};

// Fertilizer
export const mockFertilizerService = {
  async addRule(data: any): Promise<{ id: string }> { /* ... */ },
  async editRule(id: string, data: any): Promise<void> { /* ... */ },
  async duplicateRule(id: string): Promise<{ id: string }> { /* ... */ },
  async disableRule(id: string, reason: string): Promise<void> { /* ... */ },
};

// Market
export const mockMarketService = {
  async updatePrice(data: any): Promise<void> { /* ... */ },
  async generateAlert(data: any): Promise<void> { /* ... */ },
};

// Weather
export const mockWeatherService = {
  async addAlertRule(data: any): Promise<{ id: string }> { /* ... */ },
  async editAlertRule(id: string, data: any): Promise<void> { /* ... */ },
  async testAlert(id: string, data: any): Promise<void> { /* ... */ },
  async disableAlertRule(id: string): Promise<void> { /* ... */ },
};

// Notification
export const mockNotificationService = {
  async addTemplate(data: any): Promise<{ id: string }> { /* ... */ },
  async editTemplate(id: string, data: any): Promise<void> { /* ... */ },
  async sendTest(id: string, recipients: string[]): Promise<void> { /* ... */ },
};

// Language
export const mockLanguageService = {
  async addContent(data: any): Promise<{ id: string }> { /* ... */ },
};
```

---

## Asset Slug Collision Resolution

⚠️ **CRITICAL:** Two screens use slug `desktop-save-confirmation`:

1. **Soil (index 040, node 21:564)**
   - Route: `/data/soil/save-confirmation`
   - Assets: `public/figma-assets/soil-save-confirmation/`
   - Component constant: `const ASSET = "/figma-assets/soil-save-confirmation";`

2. **Fertilizer (index 043, node 28:6)**
   - Route: `/data/fertilizer/save-confirmation`
   - Assets: `public/figma-assets/fertilizer-save-confirmation/`
   - Component constant: `const ASSET = "/figma-assets/fertilizer-save-confirmation";`

---

**End of Quick Reference**
