# Batch 5 & 6 — Navigation Dependency Map

**Purpose:** Visual flow diagram for screen navigation chains  
**Companion to:** `BATCH_5_6_IMPLEMENTATION_PLAN.md`

---

## Wave 1: Crop Database

```
CropDatabaseManagementScreen (hub)
├─→ + Add New Crop
│   └─→ /data/crops/add [028: AddNewCropScreen]
│       ├─→ Cancel → /data/crops (hub)
│       └─→ Save → /data/crops (hub) [no success screen]
│
├─→ Edit (table row action)
│   └─→ /data/crops/edit/demo [035: EditCropDetailsScreen]
│       ├─→ Cancel → /data/crops (hub)
│       ├─→ Save Changes → /data/crops (hub)
│       └─→ Disable Crop button
│           └─→ /data/crops/disable-confirm [036: DisableCropConfirmationScreen]
│               ├─→ Cancel → /data/crops/edit/demo
│               └─→ Confirm Disable → /data/crops (hub)
│
└─→ (from any crop action) → /data/crops (hub) [always return here]
```

### Employee Review Chain (Batch D, cross-domain)

```
EmployeeManagementScreen (hub)
└─→ + Add Employee → /employees/add [027: AddEmployeeFormScreen, Batch 4]
    ├─→ Cancel / Save Draft → /employees (hub)
    └─→ Add Employee button
        └─→ /employees/review-confirm [033: ReviewConfirmEmployeeScreen]
            ├─→ Back → /employees/add
            └─→ Confirm button
                └─→ /employees/added-success [034: EmployeeAddedSuccessScreen]
                    ├─→ View Profile → /employees (hub)
                    └─→ Add Another → /employees/add
```

---

## Wave 2: Soil Database

```
SoilDatabaseManagementScreen (hub)
├─→ + Add New Soil Type
│   └─→ /data/soil/add [029: AddNewSoilTypeScreen]
│       ├─→ Cancel → /data/soil (hub)
│       └─→ Add Soil Type → /data/soil (hub) [no confirm/success intermediary]
│
├─→ Edit Rule (table row action)
│   └─→ /data/soil/edit-rule [037: EditSoilRuleScreen]
│       ├─→ Cancel → /data/soil (hub)
│       └─→ Save Changes button
│           └─→ /data/soil/review-changes [039: ReviewSoilChangesScreen]
│               ├─→ Back → /data/soil/edit-rule
│               └─→ Confirm button
│                   └─→ /data/soil/save-confirmation [040: SoilSaveConfirmationScreen]
│                       └─→ Back to Soil Database → /data/soil (hub)
│
└─→ Add Crop Mapping (from table or detail)
    └─→ /data/soil/add-crop-mapping [038: AddCropMappingSoilScreen]
        ├─→ Cancel → /data/soil (hub)
        └─→ Save Mapping button
            └─→ /data/soil/review-changes [039: ReviewSoilChangesScreen]
                ├─→ Back → /data/soil/add-crop-mapping
                └─→ Confirm button
                    └─→ /data/soil/save-confirmation [040: SoilSaveConfirmationScreen]
                        └─→ Back to Soil Database → /data/soil (hub)
```

**Note:** Review Changes (039) and Save Confirmation (040) are **shared** by both edit-rule and add-crop-mapping flows. Logic must detect origin to route Back correctly.

---

## Wave 3: Fertilizer

```
FertilizerGuideManagementScreen (hub)
├─→ + Add New Rule
│   └─→ /data/fertilizer/add [030: AddNewFertilizerRuleScreen]
│       ├─→ Cancel → /data/fertilizer (hub)
│       └─→ Add Rule → /data/fertilizer (hub)
│
├─→ Edit (table row action)
│   └─→ /data/fertilizer/edit [041: EditFertilizerRuleScreen]
│       ├─→ Cancel → /data/fertilizer (hub)
│       └─→ Save Changes button
│           └─→ /data/fertilizer/save-confirmation [043: FertilizerSaveConfirmationScreen]
│               └─→ Back to Fertilizer Guide → /data/fertilizer (hub)
│
├─→ View Crop Guide (table row action)
│   └─→ /data/fertilizer/crop-guide [042: FertilizerCropGuideScreen]
│       └─→ Back → /data/fertilizer (hub)
│
├─→ Duplicate (table row action)
│   └─→ /data/fertilizer/duplicate [044: DuplicateFertilizerRuleScreen]
│       ├─→ Cancel → /data/fertilizer (hub)
│       └─→ Confirm Duplicate → /data/fertilizer (hub)
│
└─→ Disable (table row action)
    └─→ /data/fertilizer/disable [045: DisableFertilizerRuleScreen]
        ├─→ Cancel → /data/fertilizer (hub)
        └─→ Confirm Disable → /data/fertilizer (hub)
```

---

## Wave 4: Notifications & Language

### Notifications Flow

```
NotificationTemplatesManagementScreen (hub)
├─→ + Add Template
│   └─→ /data/notifications/add [031: AddNewNotificationTemplateScreen]
│       ├─→ Cancel → /data/notifications (hub)
│       └─→ Save Template → /data/notifications (hub)
│
├─→ Edit (table row action)
│   └─→ /data/notifications/edit [057: EditNotificationTemplateScreen]
│       ├─→ Cancel → /data/notifications (hub)
│       ├─→ Preview button
│       │   └─→ /data/notifications/preview [058: PreviewNotificationMessageScreen]
│       │       └─→ Back → /data/notifications/edit
│       │
│       ├─→ Send Test button
│       │   └─→ /data/notifications/send-test [062: SendTestNotificationScreen]
│       │       ├─→ Cancel → /data/notifications/edit
│       │       └─→ Send Test → /data/notifications/edit [with toast confirmation]
│       │
│       └─→ Save Changes → /data/notifications (hub)
│
└─→ Send Test (from hub action)
    └─→ /data/notifications/send-test [062: SendTestNotificationScreen]
        ├─→ Cancel → /data/notifications (hub)
        └─→ Send Test → /data/notifications (hub)
```

### Language Flow

```
LanguageContentManagementScreen (hub)
└─→ + Add Content
    └─→ /data/language/add [032: AddNewLanguageContentScreen]
        ├─→ Cancel → /data/language (hub)
        └─→ Save Content → /data/language (hub)
```

**Note:** Batch F (indices 066–069) contains additional language workflows (save-success, auto-fill, mark-reviewed, request-review). Not in scope for Batch 5/6.

---

## Wave 5: Market Prices & Weather Alerts

### Market Prices Flow

```
MarketPricesManagementScreen (hub)
├─→ Edit Price (table row action)
│   └─→ /data/market-prices/edit [046: EditMarketPriceScreen]
│       ├─→ Cancel → /data/market-prices (hub)
│       └─→ Update Price button
│           └─→ /data/market-prices/update-success [049: UpdatePriceSuccessScreen]
│               ├─→ Back to Market Prices → /data/market-prices (hub)
│               └─→ View History → /data/market-prices/history
│
├─→ Generate Alert (table row action)
│   └─→ /data/market-prices/generate-alert [047: GeneratePriceAlertScreen]
│       ├─→ Cancel → /data/market-prices (hub)
│       └─→ Send Alert button
│           └─→ /data/market-prices/alert-success [050: SendAlertSuccessScreen]
│               └─→ Back to Market Prices → /data/market-prices (hub)
│
└─→ View History (table row action)
    └─→ /data/market-prices/history [048: ViewPriceHistoryScreen]
        └─→ Back → /data/market-prices (hub)
```

### Weather Alerts Flow

```
WeatherAlertRulesManagementScreen (hub)
├─→ + Add Alert Rule
│   └─→ /data/weather-alerts/add [051: AddWeatherAlertRuleScreen]
│       ├─→ Cancel → /data/weather-alerts (hub)
│       └─→ Save Rule button
│           └─→ /data/weather-alerts/save-success [056: SaveWeatherAlertSuccessScreen]
│               ├─→ Back to Weather Alerts → /data/weather-alerts (hub)
│               └─→ Add Another Rule → /data/weather-alerts/add
│
├─→ Edit (table row action)
│   └─→ /data/weather-alerts/edit [052: EditWeatherAlertRuleScreen]
│       ├─→ Cancel → /data/weather-alerts (hub)
│       ├─→ Preview Message button
│       │   └─→ /data/weather-alerts/message-preview [054: WeatherAlertMessagePreviewScreen]
│       │       └─→ Back → /data/weather-alerts/edit
│       │
│       ├─→ Test Alert button
│       │   └─→ /data/weather-alerts/test [053: TestWeatherAlertScreen]
│       │       ├─→ Cancel → /data/weather-alerts/edit
│       │       └─→ Send Test → /data/weather-alerts/edit [with toast]
│       │
│       └─→ Save Changes button
│           └─→ /data/weather-alerts/save-success [056: SaveWeatherAlertSuccessScreen]
│               └─→ Back to Weather Alerts → /data/weather-alerts (hub)
│
└─→ Disable (table row action)
    └─→ /data/weather-alerts/disable [055: DisableWeatherAlertRuleScreen]
        ├─→ Cancel → /data/weather-alerts (hub)
        └─→ Confirm Disable → /data/weather-alerts (hub)
```

---

## Implementation Dependencies

### Must Implement Before (Blocking Dependencies)

| Screen | Blocks | Reason |
| --- | --- | --- |
| 033: ReviewConfirmEmployee | 034: EmployeeAddedSuccess | Review must route to success |
| 037: EditSoilRule | 039: ReviewSoilChanges | Edit routes to review |
| 038: AddCropMapping | 039: ReviewSoilChanges | Add-mapping routes to review |
| 039: ReviewSoilChanges | 040: SoilSaveConfirmation | Review routes to save confirm |
| 041: EditFertilizerRule | 043: FertilizerSaveConfirmation | Edit routes to confirm |
| 046: EditMarketPrice | 049: UpdatePriceSuccess | Edit routes to success |
| 047: GeneratePriceAlert | 050: SendAlertSuccess | Generate routes to success |
| 051: AddWeatherAlertRule | 056: SaveWeatherAlertSuccess | Add routes to success |
| 052: EditWeatherAlertRule | 056: SaveWeatherAlertSuccess | Edit routes to success |
| 052: EditWeatherAlertRule | 054: MessagePreview | Edit links to preview |
| 052: EditWeatherAlertRule | 053: TestAlert | Edit links to test |
| 057: EditNotificationTemplate | 058: PreviewMessage | Edit links to preview |
| 057: EditNotificationTemplate | 062: SendTest | Edit links to send-test |

### Can Implement in Parallel (No Blocking)

- Add screens (028, 029, 030, 031, 032, 051) — no downstream dependencies
- Disable/cancel screens (036, 045, 055) — terminal actions, return to hub
- Standalone preview/history screens (042, 048) — accessed from hub, return to hub
- Duplicate screen (044) — terminal action

---

## Navigation State Requirements

### Screens Needing Origin Tracking

**039: ReviewSoilChangesScreen**
- **Problem:** Shared by edit-rule (037) and add-crop-mapping (038)
- **Solution:** Accept query param `?from=edit-rule` or `?from=add-crop-mapping`
- **Back button logic:**
  ```tsx
  const from = searchParams.get('from') || 'edit-rule';
  const backHref = from === 'add-crop-mapping' 
    ? '/data/soil/add-crop-mapping' 
    : '/data/soil/edit-rule';
  ```

**058: PreviewNotificationMessageScreen**
- **Problem:** Accessed from edit (057) but must return to edit
- **Solution:** WorkflowBackBar `href="/data/notifications/edit"`

**054: WeatherAlertMessagePreviewScreen**
- **Problem:** Accessed from edit (052) but must return to edit
- **Solution:** WorkflowBackBar `href="/data/weather-alerts/edit"`

**062: SendTestNotificationScreen**
- **Problem:** Can be accessed from hub OR edit screen
- **Solution:** Accept query param `?returnTo=hub` or `?returnTo=edit`
- **Success navigation:**
  ```tsx
  const returnTo = searchParams.get('returnTo') || 'hub';
  const successHref = returnTo === 'edit' 
    ? '/data/notifications/edit' 
    : '/data/notifications';
  ```

---

## Hub CTA Updates Required

### CropDatabaseManagementScreen.tsx
```tsx
<Link href="/data/crops/add">+ Add New Crop</Link>
{/* Per-row actions */}
<Link href="/data/crops/edit/demo">Edit</Link>
```

### SoilDatabaseManagementScreen.tsx
```tsx
<Link href="/data/soil/add">+ Add New Soil Type</Link>
{/* Per-row actions */}
<Link href="/data/soil/edit-rule">Edit Rule</Link>
<Link href="/data/soil/add-crop-mapping">Add Crop Mapping</Link>
```

### FertilizerGuideManagementScreen.tsx
```tsx
<Link href="/data/fertilizer/add">+ Add New Rule</Link>
{/* Per-row actions */}
<Link href="/data/fertilizer/edit">Edit</Link>
<Link href="/data/fertilizer/crop-guide">View Crop Guide</Link>
<Link href="/data/fertilizer/duplicate">Duplicate</Link>
<Link href="/data/fertilizer/disable">Disable</Link>
```

### MarketPricesManagementScreen.tsx
```tsx
{/* Per-row actions */}
<Link href="/data/market-prices/edit">Edit Price</Link>
<Link href="/data/market-prices/generate-alert">Generate Alert</Link>
<Link href="/data/market-prices/history">View History</Link>
```

### WeatherAlertRulesManagementScreen.tsx
```tsx
<Link href="/data/weather-alerts/add">+ Add Alert Rule</Link>
{/* Per-row actions */}
<Link href="/data/weather-alerts/edit">Edit</Link>
<Link href="/data/weather-alerts/test">Test Alert</Link>
<Link href="/data/weather-alerts/disable">Disable</Link>
```

### NotificationTemplatesManagementScreen.tsx
```tsx
<Link href="/data/notifications/add">+ Add Template</Link>
{/* Per-row actions */}
<Link href="/data/notifications/edit">Edit</Link>
<Link href="/data/notifications/send-test?returnTo=hub">Send Test</Link>
```

### LanguageContentManagementScreen.tsx
```tsx
<Link href="/data/language/add">+ Add Content</Link>
```

### EmployeeManagementScreen.tsx
```tsx
<Link href="/employees/add">+ Add Employee</Link>
{/* Batch 4 already has this, confirming it links to review-confirm */}
```

---

## Critical Navigation Rules

1. **All Cancel buttons** → Parent hub (e.g., `/data/crops`)
2. **All WorkflowBackBar** → Parent hub (except preview/test screens which return to edit)
3. **All success screens primary CTA** → Parent hub
4. **All confirm screens Back** → Previous form/edit screen
5. **Shared screens (039: ReviewSoilChanges)** → Use query params to track origin
6. **Preview/test modal-like screens** → Return to edit screen, not hub

---

## Testing Checklist Per Wave

After implementing each wave, verify:

- [ ] Hub CTA opens correct form route
- [ ] Form Cancel returns to hub
- [ ] Form Submit routes to confirm/success (if applicable) or hub
- [ ] Confirm Cancel returns to form
- [ ] Confirm Submit routes to success or hub
- [ ] Success primary CTA returns to hub
- [ ] Success secondary CTA (if any) routes correctly
- [ ] WorkflowBackBar label and href are correct
- [ ] No dead-end routes (every screen has exit path)
- [ ] Browser back button works naturally (Next.js router handles this)

---

**End of Navigation Dependency Map**
