import fs from "fs";
import path from "path";

const root = "c:/Users/HP/Documents/kisanSangam-App/admin";

const screens = [
  {
    file: "src/features/data/components/AddNewCropScreen.tsx",
    exportName: "AddNewCropScreen",
    kind: "form",
    key: "addNewCrop",
    page: "src/app/(portal)/data/crops/add/page.tsx",
    route: "/data/crops/add",
    pageFn: "CropsAddPage",
  },
  {
    file: "src/features/data/components/AddNewSoilTypeScreen.tsx",
    exportName: "AddNewSoilTypeScreen",
    kind: "form",
    key: "addNewSoilType",
    page: "src/app/(portal)/data/soil/add/page.tsx",
    route: "/data/soil/add",
    pageFn: "SoilAddPage",
  },
  {
    file: "src/features/data/components/AddNewFertilizerRuleScreen.tsx",
    exportName: "AddNewFertilizerRuleScreen",
    kind: "form",
    key: "addNewFertilizerRule",
    page: "src/app/(portal)/data/fertilizer/add/page.tsx",
    route: "/data/fertilizer/add",
    pageFn: "FertilizerAddPage",
  },
  {
    file: "src/features/data/components/AddNotificationTemplateScreen.tsx",
    exportName: "AddNotificationTemplateScreen",
    kind: "form",
    key: "addNotificationTemplate",
    page: "src/app/(portal)/data/notifications/add/page.tsx",
    route: "/data/notifications/add",
    pageFn: "NotificationsAddPage",
  },
  {
    file: "src/features/data/components/AddLanguageContentScreen.tsx",
    exportName: "AddLanguageContentScreen",
    kind: "form",
    key: "addLanguageContent",
    page: "src/app/(portal)/data/language/add/page.tsx",
    route: "/data/language/add",
    pageFn: "LanguageAddPage",
  },
  {
    file: "src/features/employees/components/ReviewConfirmEmployeeScreen.tsx",
    exportName: "ReviewConfirmEmployeeScreen",
    kind: "confirm",
    key: "reviewConfirmEmployee",
    page: "src/app/(portal)/employees/review-confirm/page.tsx",
    route: "/employees/review-confirm",
    pageFn: "EmployeesReviewConfirmPage",
  },
  {
    file: "src/features/employees/components/EmployeeAddedSuccessScreen.tsx",
    exportName: "EmployeeAddedSuccessScreen",
    kind: "success",
    key: "employeeAddedSuccess",
    page: "src/app/(portal)/employees/added-success/page.tsx",
    route: "/employees/added-success",
    pageFn: "EmployeesAddedSuccessPage",
  },
  {
    file: "src/features/data/components/EditCropDetailsScreen.tsx",
    exportName: "EditCropDetailsScreen",
    kind: "form",
    key: "editCropDetails",
    page: "src/app/(portal)/data/crops/edit/demo/page.tsx",
    route: "/data/crops/edit/demo",
    pageFn: "CropsEditDemoPage",
  },
  {
    file: "src/features/data/components/DisableCropConfirmationScreen.tsx",
    exportName: "DisableCropConfirmationScreen",
    kind: "confirm",
    key: "disableCropConfirm",
    page: "src/app/(portal)/data/crops/disable-confirm/page.tsx",
    route: "/data/crops/disable-confirm",
    pageFn: "CropsDisableConfirmPage",
  },
  {
    file: "src/features/data/components/EditSoilRuleScreen.tsx",
    exportName: "EditSoilRuleScreen",
    kind: "form",
    key: "editSoilRule",
    page: "src/app/(portal)/data/soil/edit-rule/page.tsx",
    route: "/data/soil/edit-rule",
    pageFn: "SoilEditRulePage",
  },
  {
    file: "src/features/data/components/AddCropMappingScreen.tsx",
    exportName: "AddCropMappingScreen",
    kind: "form",
    key: "addCropMapping",
    page: "src/app/(portal)/data/soil/add-crop-mapping/page.tsx",
    route: "/data/soil/add-crop-mapping",
    pageFn: "SoilAddCropMappingPage",
  },
  {
    file: "src/features/data/components/ReviewSoilChangesScreen.tsx",
    exportName: "ReviewSoilChangesScreen",
    kind: "confirm",
    key: "reviewSoilChanges",
    page: "src/app/(portal)/data/soil/review-changes/page.tsx",
    route: "/data/soil/review-changes",
    pageFn: "SoilReviewChangesPage",
  },
  {
    file: "src/features/data/components/SoilSaveConfirmationScreen.tsx",
    exportName: "SoilSaveConfirmationScreen",
    kind: "success",
    key: "soilSaveConfirmation",
    page: "src/app/(portal)/data/soil/save-confirmation/page.tsx",
    route: "/data/soil/save-confirmation",
    pageFn: "SoilSaveConfirmationPage",
  },
  {
    file: "src/features/data/components/EditFertilizerRuleScreen.tsx",
    exportName: "EditFertilizerRuleScreen",
    kind: "form",
    key: "editFertilizerRule",
    page: "src/app/(portal)/data/fertilizer/edit/page.tsx",
    route: "/data/fertilizer/edit",
    pageFn: "FertilizerEditPage",
  },
  {
    file: "src/features/data/components/FertilizerCropGuideScreen.tsx",
    exportName: "FertilizerCropGuideScreen",
    kind: "detail",
    key: "fertilizerCropGuide",
    page: "src/app/(portal)/data/fertilizer/crop-guide/page.tsx",
    route: "/data/fertilizer/crop-guide",
    pageFn: "FertilizerCropGuidePage",
  },
  {
    file: "src/features/data/components/FertilizerSaveConfirmationScreen.tsx",
    exportName: "FertilizerSaveConfirmationScreen",
    kind: "success",
    key: "fertilizerSaveConfirmation",
    page: "src/app/(portal)/data/fertilizer/save-confirmation/page.tsx",
    route: "/data/fertilizer/save-confirmation",
    pageFn: "FertilizerSaveConfirmationPage",
  },
  {
    file: "src/features/data/components/DuplicateFertilizerRuleScreen.tsx",
    exportName: "DuplicateFertilizerRuleScreen",
    kind: "confirm",
    key: "duplicateFertilizerRule",
    page: "src/app/(portal)/data/fertilizer/duplicate/page.tsx",
    route: "/data/fertilizer/duplicate",
    pageFn: "FertilizerDuplicatePage",
  },
  {
    file: "src/features/data/components/DisableFertilizerRuleScreen.tsx",
    exportName: "DisableFertilizerRuleScreen",
    kind: "confirm",
    key: "disableFertilizerRule",
    page: "src/app/(portal)/data/fertilizer/disable/page.tsx",
    route: "/data/fertilizer/disable",
    pageFn: "FertilizerDisablePage",
  },
  {
    file: "src/features/data/components/EditMarketPriceScreen.tsx",
    exportName: "EditMarketPriceScreen",
    kind: "form",
    key: "editMarketPrice",
    page: "src/app/(portal)/data/market-prices/edit/page.tsx",
    route: "/data/market-prices/edit",
    pageFn: "MarketPricesEditPage",
  },
  {
    file: "src/features/data/components/GeneratePriceAlertScreen.tsx",
    exportName: "GeneratePriceAlertScreen",
    kind: "form",
    key: "generatePriceAlert",
    page: "src/app/(portal)/data/market-prices/generate-alert/page.tsx",
    route: "/data/market-prices/generate-alert",
    pageFn: "MarketPricesGenerateAlertPage",
  },
  {
    file: "src/features/data/components/MarketPriceHistoryScreen.tsx",
    exportName: "MarketPriceHistoryScreen",
    kind: "queue",
    key: "marketPriceHistory",
    page: "src/app/(portal)/data/market-prices/history/page.tsx",
    route: "/data/market-prices/history",
    pageFn: "MarketPricesHistoryPage",
  },
  {
    file: "src/features/data/components/UpdatePriceSuccessScreen.tsx",
    exportName: "UpdatePriceSuccessScreen",
    kind: "success",
    key: "updatePriceSuccess",
    page: "src/app/(portal)/data/market-prices/update-success/page.tsx",
    route: "/data/market-prices/update-success",
    pageFn: "MarketPricesUpdateSuccessPage",
  },
  {
    file: "src/features/data/components/SendAlertSuccessScreen.tsx",
    exportName: "SendAlertSuccessScreen",
    kind: "success",
    key: "sendAlertSuccess",
    page: "src/app/(portal)/data/market-prices/alert-success/page.tsx",
    route: "/data/market-prices/alert-success",
    pageFn: "MarketPricesAlertSuccessPage",
  },
  {
    file: "src/features/data/components/AddWeatherAlertRuleScreen.tsx",
    exportName: "AddWeatherAlertRuleScreen",
    kind: "form",
    key: "addWeatherAlertRule",
    page: "src/app/(portal)/data/weather-alerts/add/page.tsx",
    route: "/data/weather-alerts/add",
    pageFn: "WeatherAlertsAddPage",
  },
  {
    file: "src/features/data/components/EditWeatherAlertRuleScreen.tsx",
    exportName: "EditWeatherAlertRuleScreen",
    kind: "form",
    key: "editWeatherAlertRule",
    page: "src/app/(portal)/data/weather-alerts/edit/page.tsx",
    route: "/data/weather-alerts/edit",
    pageFn: "WeatherAlertsEditPage",
  },
  {
    file: "src/features/data/components/TestWeatherAlertScreen.tsx",
    exportName: "TestWeatherAlertScreen",
    kind: "success",
    key: "testWeatherAlert",
    page: "src/app/(portal)/data/weather-alerts/test/page.tsx",
    route: "/data/weather-alerts/test",
    pageFn: "WeatherAlertsTestPage",
  },
  {
    file: "src/features/data/components/WeatherMessagePreviewScreen.tsx",
    exportName: "WeatherMessagePreviewScreen",
    kind: "success",
    key: "weatherMessagePreview",
    page: "src/app/(portal)/data/weather-alerts/message-preview/page.tsx",
    route: "/data/weather-alerts/message-preview",
    pageFn: "WeatherAlertsMessagePreviewPage",
  },
  {
    file: "src/features/data/components/DisableWeatherRuleScreen.tsx",
    exportName: "DisableWeatherRuleScreen",
    kind: "confirm",
    key: "disableWeatherRule",
    page: "src/app/(portal)/data/weather-alerts/disable/page.tsx",
    route: "/data/weather-alerts/disable",
    pageFn: "WeatherAlertsDisablePage",
  },
  {
    file: "src/features/data/components/WeatherSaveSuccessScreen.tsx",
    exportName: "WeatherSaveSuccessScreen",
    kind: "success",
    key: "weatherSaveSuccess",
    page: "src/app/(portal)/data/weather-alerts/save-success/page.tsx",
    route: "/data/weather-alerts/save-success",
    pageFn: "WeatherAlertsSaveSuccessPage",
  },
  {
    file: "src/features/data/components/EditNotificationTemplateScreen.tsx",
    exportName: "EditNotificationTemplateScreen",
    kind: "form",
    key: "editNotificationTemplate",
    page: "src/app/(portal)/data/notifications/edit/page.tsx",
    route: "/data/notifications/edit",
    pageFn: "NotificationsEditPage",
  },
  {
    file: "src/features/data/components/PreviewNotificationScreen.tsx",
    exportName: "PreviewNotificationScreen",
    kind: "success",
    key: "previewNotification",
    page: "src/app/(portal)/data/notifications/preview/page.tsx",
    route: "/data/notifications/preview",
    pageFn: "NotificationsPreviewPage",
  },
  {
    file: "src/features/data/components/SendTestNotificationScreen.tsx",
    exportName: "SendTestNotificationScreen",
    kind: "form",
    key: "sendTestNotification",
    page: "src/app/(portal)/data/notifications/send-test/page.tsx",
    route: "/data/notifications/send-test",
    pageFn: "NotificationsSendTestPage",
  },
];

const kindMap = {
  form: "DedicatedFormScreen",
  confirm: "DedicatedConfirmScreen",
  success: "DedicatedSuccessScreen",
  detail: "DedicatedDetailScreen",
  queue: "DedicatedQueueScreen",
};

for (const s of screens) {
  const component = `"use client";

import { ${kindMap[s.kind]} } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch56 } from "@/features/workflows/batch56Configs";

export function ${s.exportName}() {
  return <${kindMap[s.kind]} config={batch56.${s.key}} />;
}
`;
  const full = path.join(root, s.file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, component);

  const importPath = s.file.includes("employees")
    ? `@/features/employees/components/${s.exportName}`
    : `@/features/data/components/${s.exportName}`;

  const page = `import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { ${s.exportName} } from "${importPath}";

export default async function ${s.pageFn}() {
  await assertPortalRouteAccess("${s.route}");
  return <${s.exportName} />;
}
`;
  const pageFull = path.join(root, s.page);
  fs.mkdirSync(path.dirname(pageFull), { recursive: true });
  fs.writeFileSync(pageFull, page);
}

console.log(`Wrote ${screens.length} screens + pages`);
