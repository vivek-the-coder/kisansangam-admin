import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "../src/app/(portal)");

const routes = [
  "/soil/pending-assignments",
  "/users/pending-documents",
  "/finance/failed-payments",
  "/land-leasing/pending-approvals",
  "/users/profile/demo",
  "/users/block-confirmation",
  "/subscriptions/manage/demo",
  "/soil/bookings/ST-2041",
  "/employees/add",
  "/data/crops/add",
  "/data/soil/add",
  "/data/fertilizer/add",
  "/data/notifications/add",
  "/data/language/add",
  "/employees/review-confirm",
  "/employees/added-success",
  "/data/crops/edit/demo",
  "/data/crops/disable-confirm",
  "/data/soil/edit-rule",
  "/data/soil/add-crop-mapping",
  "/data/soil/review-changes",
  "/data/soil/save-confirmation",
  "/data/fertilizer/edit",
  "/data/fertilizer/crop-guide",
  "/data/fertilizer/save-confirmation",
  "/data/fertilizer/duplicate",
  "/data/fertilizer/disable",
  "/data/market-prices/edit",
  "/data/market-prices/generate-alert",
  "/data/market-prices/history",
  "/data/market-prices/update-success",
  "/data/market-prices/alert-success",
  "/data/weather-alerts/add",
  "/data/weather-alerts/edit",
  "/data/weather-alerts/test",
  "/data/weather-alerts/message-preview",
  "/data/weather-alerts/disable",
  "/data/weather-alerts/save-success",
  "/data/notifications/edit",
  "/data/notifications/preview",
  "/data/notifications/send-test",
  "/data/ai-rules/review",
  "/data/ai-rules/approve",
  "/data/ai-rules/edit-weights",
  "/data/ai-rules/simulate",
  "/data/ai-rules/compare",
  "/data/ai-rules/update",
  "/data/language/save-success",
  "/data/language/auto-fill",
  "/data/language/mark-reviewed",
  "/data/language/request-review",
  "/soil/create-task",
  "/soil/assign-employee",
  "/soil/reassign-visit",
  "/soil/push-report",
  "/soil/cancel-request",
  "/soil/assign-task",
  "/soil/tasks/demo",
  "/soil/pushed-success",
  "/land-leasing/leases/demo",
  "/land-leasing/approve",
  "/land-leasing/reject",
  "/land-leasing/documents",
  "/land-leasing/mark-active",
  "/land-leasing/download-agreement",
  "/land-leasing/approval-success",
  "/land-leasing/rejected-success",
  "/land-leasing/verification-documents",
];

for (const route of routes) {
  const dir = path.join(root, ...route.split("/").filter(Boolean));
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "page.tsx");
  const content = `import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { getWorkflowByRoute } from "@/lib/navigation/workflow-routes";
import { WorkflowScreenView } from "@/features/workflows/WorkflowScreenView";
import { notFound } from "next/navigation";

const ROUTE = "${route}";

export default async function WorkflowPage() {
  await assertPortalRouteAccess(ROUTE);
  const screen = getWorkflowByRoute(ROUTE);
  if (!screen) notFound();
  return <WorkflowScreenView screen={screen} />;
}
`;
  fs.writeFileSync(file, content);
}

console.log(`Generated ${routes.length} workflow pages`);
