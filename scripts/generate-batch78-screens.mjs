import fs from "fs";
import path from "path";

const root = "c:/Users/HP/Documents/kisanSangam-App/admin";

const screens = [
  // Batch 7 / F
  {
    file: "src/features/data/components/AiRulesReviewScreen.tsx",
    exportName: "AiRulesReviewScreen",
    kind: "queue",
    key: "aiRulesReview",
    page: "src/app/(portal)/data/ai-rules/review/page.tsx",
    route: "/data/ai-rules/review",
    pageFn: "AiRulesReviewPage",
  },
  {
    file: "src/features/data/components/AiRulesApproveScreen.tsx",
    exportName: "AiRulesApproveScreen",
    kind: "confirm",
    key: "aiRulesApprove",
    page: "src/app/(portal)/data/ai-rules/approve/page.tsx",
    route: "/data/ai-rules/approve",
    pageFn: "AiRulesApprovePage",
  },
  {
    file: "src/features/data/components/AiRulesEditWeightsScreen.tsx",
    exportName: "AiRulesEditWeightsScreen",
    kind: "form",
    key: "aiRulesEditWeights",
    page: "src/app/(portal)/data/ai-rules/edit-weights/page.tsx",
    route: "/data/ai-rules/edit-weights",
    pageFn: "AiRulesEditWeightsPage",
  },
  {
    file: "src/features/data/components/AiRulesSimulateScreen.tsx",
    exportName: "AiRulesSimulateScreen",
    kind: "detail",
    key: "aiRulesSimulate",
    page: "src/app/(portal)/data/ai-rules/simulate/page.tsx",
    route: "/data/ai-rules/simulate",
    pageFn: "AiRulesSimulatePage",
  },
  {
    file: "src/features/data/components/AiRulesCompareScreen.tsx",
    exportName: "AiRulesCompareScreen",
    kind: "detail",
    key: "aiRulesCompare",
    page: "src/app/(portal)/data/ai-rules/compare/page.tsx",
    route: "/data/ai-rules/compare",
    pageFn: "AiRulesComparePage",
  },
  {
    file: "src/features/data/components/AiRulesUpdateScreen.tsx",
    exportName: "AiRulesUpdateScreen",
    kind: "form",
    key: "aiRulesUpdate",
    page: "src/app/(portal)/data/ai-rules/update/page.tsx",
    route: "/data/ai-rules/update",
    pageFn: "AiRulesUpdatePage",
  },
  {
    file: "src/features/data/components/LanguageSaveSuccessScreen.tsx",
    exportName: "LanguageSaveSuccessScreen",
    kind: "success",
    key: "languageSaveSuccess",
    page: "src/app/(portal)/data/language/save-success/page.tsx",
    route: "/data/language/save-success",
    pageFn: "LanguageSaveSuccessPage",
  },
  {
    file: "src/features/data/components/LanguageAutoFillScreen.tsx",
    exportName: "LanguageAutoFillScreen",
    kind: "form",
    key: "languageAutoFill",
    page: "src/app/(portal)/data/language/auto-fill/page.tsx",
    route: "/data/language/auto-fill",
    pageFn: "LanguageAutoFillPage",
  },
  {
    file: "src/features/data/components/LanguageMarkReviewedScreen.tsx",
    exportName: "LanguageMarkReviewedScreen",
    kind: "confirm",
    key: "languageMarkReviewed",
    page: "src/app/(portal)/data/language/mark-reviewed/page.tsx",
    route: "/data/language/mark-reviewed",
    pageFn: "LanguageMarkReviewedPage",
  },
  {
    file: "src/features/data/components/LanguageRequestReviewScreen.tsx",
    exportName: "LanguageRequestReviewScreen",
    kind: "form",
    key: "languageRequestReview",
    page: "src/app/(portal)/data/language/request-review/page.tsx",
    route: "/data/language/request-review",
    pageFn: "LanguageRequestReviewPage",
  },
  // Batch 8 / G
  {
    file: "src/features/soil/components/SoilCreateTaskScreen.tsx",
    exportName: "SoilCreateTaskScreen",
    kind: "form",
    key: "soilCreateTask",
    page: "src/app/(portal)/soil/create-task/page.tsx",
    route: "/soil/create-task",
    pageFn: "SoilCreateTaskPage",
    feature: "soil",
  },
  {
    file: "src/features/soil/components/SoilAssignEmployeeScreen.tsx",
    exportName: "SoilAssignEmployeeScreen",
    kind: "form",
    key: "soilAssignEmployee",
    page: "src/app/(portal)/soil/assign-employee/page.tsx",
    route: "/soil/assign-employee",
    pageFn: "SoilAssignEmployeePage",
    feature: "soil",
  },
  {
    file: "src/features/soil/components/SoilReassignVisitScreen.tsx",
    exportName: "SoilReassignVisitScreen",
    kind: "form",
    key: "soilReassignVisit",
    page: "src/app/(portal)/soil/reassign-visit/page.tsx",
    route: "/soil/reassign-visit",
    pageFn: "SoilReassignVisitPage",
    feature: "soil",
  },
  {
    file: "src/features/soil/components/SoilPushReportScreen.tsx",
    exportName: "SoilPushReportScreen",
    kind: "form",
    key: "soilPushReport",
    page: "src/app/(portal)/soil/push-report/page.tsx",
    route: "/soil/push-report",
    pageFn: "SoilPushReportPage",
    feature: "soil",
  },
  {
    file: "src/features/soil/components/SoilCancelRequestScreen.tsx",
    exportName: "SoilCancelRequestScreen",
    kind: "confirm",
    key: "soilCancelRequest",
    page: "src/app/(portal)/soil/cancel-request/page.tsx",
    route: "/soil/cancel-request",
    pageFn: "SoilCancelRequestPage",
    feature: "soil",
  },
  {
    file: "src/features/soil/components/SoilAssignTaskScreen.tsx",
    exportName: "SoilAssignTaskScreen",
    kind: "form",
    key: "soilAssignTask",
    page: "src/app/(portal)/soil/assign-task/page.tsx",
    route: "/soil/assign-task",
    pageFn: "SoilAssignTaskPage",
    feature: "soil",
  },
  {
    file: "src/features/soil/components/SoilTaskDetailScreen.tsx",
    exportName: "SoilTaskDetailScreen",
    kind: "detail",
    key: "soilTaskDetail",
    page: "src/app/(portal)/soil/tasks/demo/page.tsx",
    route: "/soil/tasks/demo",
    pageFn: "SoilTaskDetailPage",
    feature: "soil",
  },
  {
    file: "src/features/soil/components/SoilPushedSuccessScreen.tsx",
    exportName: "SoilPushedSuccessScreen",
    kind: "success",
    key: "soilPushedSuccess",
    page: "src/app/(portal)/soil/pushed-success/page.tsx",
    route: "/soil/pushed-success",
    pageFn: "SoilPushedSuccessPage",
    feature: "soil",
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
import { batch78 } from "@/features/workflows/batch78Configs";

export function ${s.exportName}() {
  return <${kindMap[s.kind]} config={batch78.${s.key}} />;
}
`;
  const full = path.join(root, s.file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, component);

  const feature = s.feature === "soil" ? "soil" : "data";
  const importPath = `@/features/${feature}/components/${s.exportName}`;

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

console.log(`Wrote ${screens.length} Batch 7/8 screens + pages`);
