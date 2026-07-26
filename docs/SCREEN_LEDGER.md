# Admin Screen Ledger — Batches A–H

Navigable screens exclude Figma frame `56:2` (“image” — asset/reference only).

## Visual recovery status

| Batch | Scope | Visual status |
| --- | --- | --- |
| Visual Batch 1 | Login, Dashboard, Finance, Subscriptions, Cost & Profit | **DIFF_REVIEW** |
| Visual Batch 2 | Employees, Users, Soil Ops, Land, Data Reports, Crops, Soil DB | **DIFF_REVIEW** |
| Visual Batch 3 | Fertilizer, Market, Weather, Notifications, Language, AI Rules | **DIFF_REVIEW** |
| Visual Batch 4 | Queues, profile, block confirm, subscription detail, soil detail, add employee | **IMPLEMENTED** (pixel gate deferred) |
| Visual Batch 5 | Create/edit workflows (crops, soil, fertilizer, employees, notif/lang add) | **IMPLEMENTED** (pixel gate deferred) |
| Visual Batch 6 | Market prices, weather alerts, notification edit/preview/test | **IMPLEMENTED** (pixel gate deferred) |
| Visual Batch 7 | AI rules + language workflows (Batch F) | **IMPLEMENTED** (pixel gate deferred) |
| Visual Batch 8 | Soil field operations (Batch G) | **IMPLEMENTED** (pixel gate deferred) |
| Visual Batch 9 | Land leasing workflows (Batch H) | **IMPLEMENTED** (pixel gate deferred) |
| Visual Batch 10–11 | — | **N/A** — no remaining navigable Figma screens (manifest ends at H; `56:2` image excluded) |

## Visual Batch 2 hubs (dedicated components)

| Route | Node | Component | Frame | Perc | Status |
| --- | --- | --- | --- | --- | --- |
| `/employees` | `1:1163` | EmployeeManagementScreen | 1440×1024 | 6.5% | DIFF_REVIEW |
| `/users` | `1:1467` | UserVerificationManagementScreen | 1440×1056 | 9.3% | DIFF_REVIEW |
| `/soil` | `1:1797` | SoilFieldOperationsScreen | 1440×1024 | 6.9% | DIFF_REVIEW |
| `/land-leasing` | `1:2078` | LandLeasingManagementScreen | 1440×1024 | 5.5% | DIFF_REVIEW |
| `/data` | `1:2385` | DataManagementReportsScreen | 1440×1256 | 11.1% | DIFF_REVIEW |
| `/data/crops` | `1:3374` | CropDatabaseManagementScreen | 1440×900 | 14.8% | DIFF_REVIEW |
| `/data/soil` | `1:3636` | SoilDatabaseManagementScreen | 1440×1024 | 9.5% | DIFF_REVIEW |

## Visual Batch 3 hubs (dedicated components)

| Route | Node | Component | Frame | Perc | Status |
| --- | --- | --- | --- | --- | --- |
| `/data/fertilizer` | `1:3914` | FertilizerGuideManagementScreen | 1440×1024 | 9.8% | DIFF_REVIEW |
| `/data/market-prices` | `1:4220` | MarketPricesManagementScreen | 1440×1024 | 9.1% | DIFF_REVIEW |
| `/data/weather-alerts` | `1:4559` | WeatherAlertRulesManagementScreen | 1440×1024 | 9.1% | DIFF_REVIEW |
| `/data/notifications` | `1:4909` | NotificationTemplatesManagementScreen | 1440×1024 | 8.5% | DIFF_REVIEW |
| `/data/language` | `1:5177` | LanguageContentManagementScreen | 1440×1024 | 10.1% | DIFF_REVIEW |
| `/data/ai-rules` | `1:5426` | AIRecommendationRulesScreen | 1440×1024 | 10.1% | DIFF_REVIEW |

## Visual Batch 4 screens (dedicated components)

| Route | Node | Component | Frame | Status |
| --- | --- | --- | --- | --- |
| `/soil/pending-assignments` | `6:6` | PendingSoilAssignmentsScreen | 1440×1059 | IMPLEMENTED |
| `/users/pending-documents` | `6:425` | DocumentsPendingVerificationScreen | 1440×1089 | IMPLEMENTED |
| `/finance/failed-payments` | `6:840` | FailedPaymentsScreen | 1440×1056 | IMPLEMENTED |
| `/land-leasing/pending-approvals` | `6:1202` | PendingLandApprovalsScreen | 1440×1079 | IMPLEMENTED |
| `/users/profile/demo` | `6:1659` | UserFullProfileScreen | 1440×1729 | IMPLEMENTED |
| `/users/block-confirmation` | `6:2144` | BlockUserConfirmationScreen | 1440×1056 | IMPLEMENTED |
| `/subscriptions/manage/demo` | `7:4` | ManageSubscriptionDetailScreen | 1440×1336 | IMPLEMENTED |
| `/soil/bookings/ST-2041` | `9:4` | SoilOperationDetailScreen | 1440×1369 | IMPLEMENTED |
| `/employees/add` | `9:644` | AddEmployeeFormScreen | 1440×1453 | IMPLEMENTED |

Authoritative nav: https://www.figma.com/board/rEq7zHIhxgLCU37SZXkoBt/flowchart-adm (supersedes prior FigJam).

See `docs/visual-recovery/TRACKER.md` and `docs/VISUAL_QA.md`.

## Batch A + A2 + B (routes complete; Batch 1–3 DIFF_REVIEW; Batches 4–6 IMPLEMENTED)

| Route | Figma Node | Status |
| --- | --- | --- |
| `/login` | `1:2` | visual **DIFF_REVIEW** |
| `/dashboard` | `1:84` | visual **DIFF_REVIEW** |
| `/finance` | `1:472` | visual **DIFF_REVIEW** |
| `/subscriptions` | `1:832` | visual **DIFF_REVIEW** |
| `/finance/cost-profit` | `1:2753` | visual **DIFF_REVIEW** (dedicated screen) |
| `/employees` … `/data/soil` (Batch 2) | see table above | dedicated **DIFF_REVIEW** |
| `/data/fertilizer` … `/data/ai-rules` (Batch 3) | see table above | dedicated **DIFF_REVIEW** |
| Batch 4 queues/details/forms | see table above | **IMPLEMENTED** |
| Batch 5 create/edit (D) | see Batch D below | **IMPLEMENTED** |
| Batch 6 market/weather/notif (E) | see Batch E below | **IMPLEMENTED** |
| Batch 7 AI/language (F) | see Batch F below | **IMPLEMENTED** |
| Batch 8 soil field ops (G) | see Batch G below | **IMPLEMENTED** |
| Batch 9 land leasing (H) | see Batch H below | **IMPLEMENTED** |

See prior Batch B section for hub permission details.

## Batches C–H (workflow screens)

Batch C–H (Visual Batches 4–9) use dedicated screen components. Typed mock mutation services only (`src/lib/services/mock-mutations.ts`). No Firestore writes.

### Batch C — operational queues and details (9) — dedicated screens

| Route | Node | Kind | Component |
| --- | --- | --- | --- |
| `/soil/pending-assignments` | `6:6` | queue | PendingSoilAssignmentsScreen |
| `/users/pending-documents` | `6:425` | queue | DocumentsPendingVerificationScreen |
| `/finance/failed-payments` | `6:840` | queue | FailedPaymentsScreen |
| `/land-leasing/pending-approvals` | `6:1202` | queue | PendingLandApprovalsScreen |
| `/users/profile/demo` | `6:1659` | detail | UserFullProfileScreen |
| `/users/block-confirmation` | `6:2144` | confirm | BlockUserConfirmationScreen |
| `/subscriptions/manage/demo` | `7:4` | detail | ManageSubscriptionDetailScreen |
| `/soil/bookings/ST-2041` | `9:4` | detail | SoilOperationDetailScreen |
| `/employees/add` | `9:644` | form | AddEmployeeFormScreen |

### Batch D — create and edit workflows (18) — dedicated screens (Visual Batch 5)

| Route | Node | Component |
| --- | --- | --- |
| `/data/crops/add` | `10:11` | AddNewCropScreen |
| `/data/soil/add` | `10:209` | AddNewSoilTypeScreen |
| `/data/fertilizer/add` | `10:399` | AddNewFertilizerRuleScreen |
| `/data/notifications/add` | `10:973` | AddNotificationTemplateScreen |
| `/data/language/add` | `10:1160` | AddLanguageContentScreen |
| `/employees/review-confirm` | `11:4` | ReviewConfirmEmployeeScreen |
| `/employees/added-success` | `11:364` | EmployeeAddedSuccessScreen |
| `/data/crops/edit/demo` | `11:505` | EditCropDetailsScreen |
| `/data/crops/disable-confirm` | `11:867` | DisableCropConfirmationScreen |
| `/data/soil/edit-rule` | `21:278` | EditSoilRuleScreen |
| `/data/soil/add-crop-mapping` | `21:372` | AddCropMappingScreen |
| `/data/soil/review-changes` | `21:466` | ReviewSoilChangesScreen |
| `/data/soil/save-confirmation` | `21:564` | SoilSaveConfirmationScreen |
| `/data/fertilizer/edit` | `27:5` | EditFertilizerRuleScreen |
| `/data/fertilizer/crop-guide` | `27:134` | FertilizerCropGuideScreen |
| `/data/fertilizer/save-confirmation` | `28:6` | FertilizerSaveConfirmationScreen |
| `/data/fertilizer/duplicate` | `28:81` | DuplicateFertilizerRuleScreen |
| `/data/fertilizer/disable` | `28:181` | DisableFertilizerRuleScreen |

### Batch E — market, weather, notifications (14) — dedicated screens (Visual Batch 6)

| Route | Node | Component |
| --- | --- | --- |
| `/data/market-prices/edit` | `31:504` | EditMarketPriceScreen |
| `/data/market-prices/generate-alert` | `31:661` | GeneratePriceAlertScreen |
| `/data/market-prices/history` | `31:878` | MarketPriceHistoryScreen |
| `/data/market-prices/update-success` | `34:4` | UpdatePriceSuccessScreen |
| `/data/market-prices/alert-success` | `34:117` | SendAlertSuccessScreen |
| `/data/weather-alerts/add` | `34:248` | AddWeatherAlertRuleScreen |
| `/data/weather-alerts/edit` | `35:290` | EditWeatherAlertRuleScreen |
| `/data/weather-alerts/test` | `35:421` | TestWeatherAlertScreen |
| `/data/weather-alerts/message-preview` | `35:524` | WeatherMessagePreviewScreen |
| `/data/weather-alerts/disable` | `35:617` | DisableWeatherRuleScreen |
| `/data/weather-alerts/save-success` | `36:4` | WeatherSaveSuccessScreen |
| `/data/notifications/edit` | `36:111` | EditNotificationTemplateScreen |
| `/data/notifications/preview` | `36:301` | PreviewNotificationScreen |
| `/data/notifications/send-test` | `36:500` | SendTestNotificationScreen |

### Batch F — AI and language (10) — dedicated screens (Visual Batch 7)

| Route | Node | Component |
| --- | --- | --- |
| `/data/ai-rules/review` | `37:290` | AiRulesReviewScreen |
| `/data/ai-rules/approve` | `37:455` | AiRulesApproveScreen |
| `/data/ai-rules/edit-weights` | `37:599` | AiRulesEditWeightsScreen |
| `/data/ai-rules/simulate` | `37:826` | AiRulesSimulateScreen |
| `/data/ai-rules/compare` | `37:979` | AiRulesCompareScreen |
| `/data/ai-rules/update` | `37:1235` | AiRulesUpdateScreen |
| `/data/language/save-success` | `38:4` | LanguageSaveSuccessScreen |
| `/data/language/auto-fill` | `38:119` | LanguageAutoFillScreen |
| `/data/language/mark-reviewed` | `38:394` | LanguageMarkReviewedScreen |
| `/data/language/request-review` | `38:676` | LanguageRequestReviewScreen |

### Batch G — soil field operations (8) — dedicated screens (Visual Batch 8)

| Route | Node | Component |
| --- | --- | --- |
| `/soil/create-task` | `39:7` | SoilCreateTaskScreen |
| `/soil/assign-employee` | `39:172` | SoilAssignEmployeeScreen |
| `/soil/reassign-visit` | `39:375` | SoilReassignVisitScreen |
| `/soil/push-report` | `39:855` | SoilPushReportScreen |
| `/soil/cancel-request` | `39:1055` | SoilCancelRequestScreen |
| `/soil/assign-task` | `39:1169` | SoilAssignTaskScreen |
| `/soil/tasks/demo` | `39:1321` | SoilTaskDetailScreen |
| `/soil/pushed-success` | `47:4` | SoilPushedSuccessScreen |

### Batch H — land leasing workflows (9) — dedicated screens (Visual Batch 9)

| Route | Node | Component |
| --- | --- | --- |
| `/land-leasing/leases/demo` | `41:11` | LandLeaseDetailScreen |
| `/land-leasing/approve` | `41:170` | LandApproveScreen |
| `/land-leasing/reject` | `41:287` | LandRejectScreen |
| `/land-leasing/documents` | `41:543` | LandDocumentsScreen |
| `/land-leasing/mark-active` | `41:750` | LandMarkActiveScreen |
| `/land-leasing/download-agreement` | `41:896` | LandDownloadAgreementScreen |
| `/land-leasing/approval-success` | `42:14` | LandApprovalSuccessScreen |
| `/land-leasing/rejected-success` | `42:153` | LandRejectedSuccessScreen |
| `/land-leasing/verification-documents` | `42:285` | LandVerificationDocumentsScreen |

## Totals

| Category | Count |
| --- | --- |
| Login + dashboard | 2 |
| Batch B hubs | 16 |
| Batches C–H workflows | 68 |
| **Navigable screens** | **86** |
| Excluded asset frame `56:2` | 1 |

## Notes

- `ADMIN_UI_PREVIEW=true` — protected routes usable without real Firebase login verification.
- Registry: `src/lib/navigation/workflow-routes.ts`
- UI renderer: `src/features/workflows/WorkflowScreenView.tsx`
- Mutations: mock only; interfaces ready for Cloud Functions later.
