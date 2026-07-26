# Visual Recovery Tracker

Status values: `NOT_FETCHED` | `REFERENCE_CAPTURED` | `IMPLEMENTED` | `DIFF_REVIEW` | `PASS` | `BLOCKED`

## Visual Batch 1 — DIFF_REVIEW

Strict gate failed (perceptual 20–24% ≫ 3%). Prior PASS revoked. Pixel rework deferred.

## Visual Batch 2 — DIFF_REVIEW

Seven dedicated hubs. Perceptual 5.5–14.8%. See `reports/batch2-summary.json`.

## Visual Batch 3 — DIFF_REVIEW

Six Data Management hubs. Perceptual 8.5–10.1%. See `reports/batch3-summary.json`.

## Visual Batch 4 — operational queues / detail / form (IMPLEMENTED)

Authoritative navigation board:
https://www.figma.com/board/rEq7zHIhxgLCU37SZXkoBt/flowchart-adm  
(Previous board `HuJjCHY1gPl3pILuPZDy1C` is **superseded**.)

| Index | Slug | Route | Component | Status |
| --- | --- | --- | --- | --- |
| 019–027 | queues / profile / block / subscription / soil detail / add employee | see SCREEN_LEDGER | dedicated Batch 4 screens | IMPLEMENTED |

## Visual Batch 5 — create/edit workflows (Batch D) — IMPLEMENTED

18 dedicated screens. Pixel gate **not run**. Shared controls: `FormControls.tsx` + `DedicatedWorkflowScreens.tsx`; configs: `batch56Configs.ts`.

| Index | Slug | Node | Route | Component | Status |
| --- | --- | --- | --- | --- | --- |
| 028 | add-new-crop | `10:11` | `/data/crops/add` | AddNewCropScreen | IMPLEMENTED |
| 029 | add-new-soil-type | `10:209` | `/data/soil/add` | AddNewSoilTypeScreen | IMPLEMENTED |
| 030 | add-new-fertilizer-rule | `10:399` | `/data/fertilizer/add` | AddNewFertilizerRuleScreen | IMPLEMENTED |
| 031 | add-new-notification-template | `10:973` | `/data/notifications/add` | AddNotificationTemplateScreen | IMPLEMENTED |
| 032 | add-new-language-content | `10:1160` | `/data/language/add` | AddLanguageContentScreen | IMPLEMENTED |
| 033 | review-confirm-employee | `11:4` | `/employees/review-confirm` | ReviewConfirmEmployeeScreen | IMPLEMENTED |
| 034 | employee-added-success | `11:364` | `/employees/added-success` | EmployeeAddedSuccessScreen | IMPLEMENTED |
| 035 | edit-crop-details | `11:505` | `/data/crops/edit/demo` | EditCropDetailsScreen | IMPLEMENTED |
| 036 | disable-crop-confirmation | `11:867` | `/data/crops/disable-confirm` | DisableCropConfirmationScreen | IMPLEMENTED |
| 037 | desktop-edit-soil-rule | `21:278` | `/data/soil/edit-rule` | EditSoilRuleScreen | IMPLEMENTED |
| 038 | desktop-add-crop-mapping | `21:372` | `/data/soil/add-crop-mapping` | AddCropMappingScreen | IMPLEMENTED |
| 039 | desktop-review-changes | `21:466` | `/data/soil/review-changes` | ReviewSoilChangesScreen | IMPLEMENTED |
| 040 | soil-save-confirmation | `21:564` | `/data/soil/save-confirmation` | SoilSaveConfirmationScreen | IMPLEMENTED |
| 041 | desktop-edit-rule | `27:5` | `/data/fertilizer/edit` | EditFertilizerRuleScreen | IMPLEMENTED |
| 042 | desktop-crop-guide | `27:134` | `/data/fertilizer/crop-guide` | FertilizerCropGuideScreen | IMPLEMENTED |
| 043 | fertilizer-save-confirmation | `28:6` | `/data/fertilizer/save-confirmation` | FertilizerSaveConfirmationScreen | IMPLEMENTED |
| 044 | desktop-duplicate-rule | `28:81` | `/data/fertilizer/duplicate` | DuplicateFertilizerRuleScreen | IMPLEMENTED |
| 045 | desktop-disable-rule | `28:181` | `/data/fertilizer/disable` | DisableFertilizerRuleScreen | IMPLEMENTED |

## Visual Batch 6 — market / weather / notifications (Batch E) — IMPLEMENTED

14 dedicated screens. Pixel gate **not run**.

| Index | Slug | Node | Route | Component | Status |
| --- | --- | --- | --- | --- | --- |
| 046 | edit-price | `31:504` | `/data/market-prices/edit` | EditMarketPriceScreen | IMPLEMENTED |
| 047 | generate-price-alert | `31:661` | `/data/market-prices/generate-alert` | GeneratePriceAlertScreen | IMPLEMENTED |
| 048 | view-history | `31:878` | `/data/market-prices/history` | MarketPriceHistoryScreen | IMPLEMENTED |
| 049 | update-price-success | `34:4` | `/data/market-prices/update-success` | UpdatePriceSuccessScreen | IMPLEMENTED |
| 050 | send-alert-success | `34:117` | `/data/market-prices/alert-success` | SendAlertSuccessScreen | IMPLEMENTED |
| 051 | add-alert-rule | `34:248` | `/data/weather-alerts/add` | AddWeatherAlertRuleScreen | IMPLEMENTED |
| 052 | edit-rule-page | `35:290` | `/data/weather-alerts/edit` | EditWeatherAlertRuleScreen | IMPLEMENTED |
| 053 | test-alert-page | `35:421` | `/data/weather-alerts/test` | TestWeatherAlertScreen | IMPLEMENTED |
| 054 | message-preview-page | `35:524` | `/data/weather-alerts/message-preview` | WeatherMessagePreviewScreen | IMPLEMENTED |
| 055 | disable-rule-page | `35:617` | `/data/weather-alerts/disable` | DisableWeatherRuleScreen | IMPLEMENTED |
| 056 | save-changes-success | `36:4` | `/data/weather-alerts/save-success` | WeatherSaveSuccessScreen | IMPLEMENTED |
| 057 | edit-template | `36:111` | `/data/notifications/edit` | EditNotificationTemplateScreen | IMPLEMENTED |
| 058 | preview-message | `36:301` | `/data/notifications/preview` | PreviewNotificationScreen | IMPLEMENTED |
| 062 | send-test | `36:500` | `/data/notifications/send-test` | SendTestNotificationScreen | IMPLEMENTED |

## Visual Batch 7 — AI + language (Batch F) — IMPLEMENTED

10 dedicated screens. Pixel gate **not run**. Configs: `batch78Configs.ts`.

| Index | Slug | Node | Route | Component | Status |
| --- | --- | --- | --- | --- | --- |
| — | review-rules-page | `37:290` | `/data/ai-rules/review` | AiRulesReviewScreen | IMPLEMENTED |
| — | approve-rule-page | `37:455` | `/data/ai-rules/approve` | AiRulesApproveScreen | IMPLEMENTED |
| — | edit-weights-page | `37:599` | `/data/ai-rules/edit-weights` | AiRulesEditWeightsScreen | IMPLEMENTED |
| — | run-simulation-page | `37:826` | `/data/ai-rules/simulate` | AiRulesSimulateScreen | IMPLEMENTED |
| — | compare-versions-page | `37:979` | `/data/ai-rules/compare` | AiRulesCompareScreen | IMPLEMENTED |
| — | update-rule-page | `37:1235` | `/data/ai-rules/update` | AiRulesUpdateScreen | IMPLEMENTED |
| — | save-translation-success | `38:4` | `/data/language/save-success` | LanguageSaveSuccessScreen | IMPLEMENTED |
| — | auto-fill-draft | `38:119` | `/data/language/auto-fill` | LanguageAutoFillScreen | IMPLEMENTED |
| — | mark-reviewed | `38:394` | `/data/language/mark-reviewed` | LanguageMarkReviewedScreen | IMPLEMENTED |
| — | request-review | `38:676` | `/data/language/request-review` | LanguageRequestReviewScreen | IMPLEMENTED |

## Visual Batch 8 — soil field operations (Batch G) — IMPLEMENTED

8 dedicated screens. Pixel gate **not run**.

| Index | Slug | Node | Route | Component | Status |
| --- | --- | --- | --- | --- | --- |
| — | create-soil-test-task | `39:7` | `/soil/create-task` | SoilCreateTaskScreen | IMPLEMENTED |
| — | assign-employee-page | `39:172` | `/soil/assign-employee` | SoilAssignEmployeeScreen | IMPLEMENTED |
| — | reassign-visit-page | `39:375` | `/soil/reassign-visit` | SoilReassignVisitScreen | IMPLEMENTED |
| — | push-report-page | `39:855` | `/soil/push-report` | SoilPushReportScreen | IMPLEMENTED |
| — | cancel-request-page | `39:1055` | `/soil/cancel-request` | SoilCancelRequestScreen | IMPLEMENTED |
| — | assign-task-page | `39:1169` | `/soil/assign-task` | SoilAssignTaskScreen | IMPLEMENTED |
| — | view-task-detail | `39:1321` | `/soil/tasks/demo` | SoilTaskDetailScreen | IMPLEMENTED |
| — | pushed-reports-success | `47:4` | `/soil/pushed-success` | SoilPushedSuccessScreen | IMPLEMENTED |

## Visual Batch 9 — land leasing (Batch H) — IMPLEMENTED

9 dedicated screens. Pixel gate **not run**. Configs: `batch9Configs.ts`.

| Index | Slug | Node | Route | Component | Status |
| --- | --- | --- | --- | --- | --- |
| — | view-lease-detail | `41:11` | `/land-leasing/leases/demo` | LandLeaseDetailScreen | IMPLEMENTED |
| — | approve-lease-page | `41:170` | `/land-leasing/approve` | LandApproveScreen | IMPLEMENTED |
| — | reject-listing-page | `41:287` | `/land-leasing/reject` | LandRejectScreen | IMPLEMENTED |
| — | view-documents-page | `41:543` | `/land-leasing/documents` | LandDocumentsScreen | IMPLEMENTED |
| — | mark-lease-active-page | `41:750` | `/land-leasing/mark-active` | LandMarkActiveScreen | IMPLEMENTED |
| — | download-agreement-page | `41:896` | `/land-leasing/download-agreement` | LandDownloadAgreementScreen | IMPLEMENTED |
| — | approval-successful | `42:14` | `/land-leasing/approval-success` | LandApprovalSuccessScreen | IMPLEMENTED |
| — | rejected-successfully | `42:153` | `/land-leasing/rejected-success` | LandRejectedSuccessScreen | IMPLEMENTED |
| — | view-verification-documents | `42:285` | `/land-leasing/verification-documents` | LandVerificationDocumentsScreen | IMPLEMENTED |

## Visual Batches 10–11 — N/A

There are only **9 visual-recovery batches**. Batches 10–11 are not needed — the Figma manifest ends after Batch H; node `56:2` (“image”) is excluded.

```text
Total visual batches: 9
Final PASS batches: 0
Batches still requiring visual work: 9
Additional screen-building batches: 0
Screens needing final visual completion: 86
```

### Navigation Repair Batch (2026-07-26) — DONE

P0 wiring fixed before continuing visual QA:

1. Dashboard urgent + quick actions → real routes (`AdminOverviewDashboard`)
2. Header primary CTA uses `PageMeta.primaryHref` (`AdminHeader` + `page-meta.ts`)
3. Employees live hub “+ Add Employee” → `/employees/add`
4. Dynamic soil booking detail: `/soil/bookings/[bookingId]`
5. Dynamic land lease detail: `/land-leasing/leases/[listingId]`

### Notes
- Figma MCP unavailable historically — shell icons reused; no reference PNGs for Batches 5–9 yet.
- All workflow routes C–H use dedicated screens; `WorkflowScreenView.tsx` is unused dead code.
- Next: Visual Batch 4 QA → fetch refs/assets 028–086 → Batches 5–9 rebuild/QA → rework 1–3 → cleanup → Firebase.
