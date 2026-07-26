import fs from "fs";
import path from "path";

const root = "c:/Users/HP/Documents/kisanSangam-App/admin";

const screens = [
  {
    file: "src/features/land/components/LandLeaseDetailScreen.tsx",
    exportName: "LandLeaseDetailScreen",
    kind: "detail",
    key: "landLeaseDetail",
    page: "src/app/(portal)/land-leasing/leases/demo/page.tsx",
    route: "/land-leasing/leases/demo",
    pageFn: "LandLeaseDetailPage",
  },
  {
    file: "src/features/land/components/LandApproveScreen.tsx",
    exportName: "LandApproveScreen",
    kind: "confirm",
    key: "landApprove",
    page: "src/app/(portal)/land-leasing/approve/page.tsx",
    route: "/land-leasing/approve",
    pageFn: "LandApprovePage",
  },
  {
    file: "src/features/land/components/LandRejectScreen.tsx",
    exportName: "LandRejectScreen",
    kind: "form",
    key: "landReject",
    page: "src/app/(portal)/land-leasing/reject/page.tsx",
    route: "/land-leasing/reject",
    pageFn: "LandRejectPage",
  },
  {
    file: "src/features/land/components/LandDocumentsScreen.tsx",
    exportName: "LandDocumentsScreen",
    kind: "detail",
    key: "landDocuments",
    page: "src/app/(portal)/land-leasing/documents/page.tsx",
    route: "/land-leasing/documents",
    pageFn: "LandDocumentsPage",
  },
  {
    file: "src/features/land/components/LandMarkActiveScreen.tsx",
    exportName: "LandMarkActiveScreen",
    kind: "form",
    key: "landMarkActive",
    page: "src/app/(portal)/land-leasing/mark-active/page.tsx",
    route: "/land-leasing/mark-active",
    pageFn: "LandMarkActivePage",
  },
  {
    file: "src/features/land/components/LandDownloadAgreementScreen.tsx",
    exportName: "LandDownloadAgreementScreen",
    kind: "success",
    key: "landDownloadAgreement",
    page: "src/app/(portal)/land-leasing/download-agreement/page.tsx",
    route: "/land-leasing/download-agreement",
    pageFn: "LandDownloadAgreementPage",
  },
  {
    file: "src/features/land/components/LandApprovalSuccessScreen.tsx",
    exportName: "LandApprovalSuccessScreen",
    kind: "success",
    key: "landApprovalSuccess",
    page: "src/app/(portal)/land-leasing/approval-success/page.tsx",
    route: "/land-leasing/approval-success",
    pageFn: "LandApprovalSuccessPage",
  },
  {
    file: "src/features/land/components/LandRejectedSuccessScreen.tsx",
    exportName: "LandRejectedSuccessScreen",
    kind: "success",
    key: "landRejectedSuccess",
    page: "src/app/(portal)/land-leasing/rejected-success/page.tsx",
    route: "/land-leasing/rejected-success",
    pageFn: "LandRejectedSuccessPage",
  },
  {
    file: "src/features/land/components/LandVerificationDocumentsScreen.tsx",
    exportName: "LandVerificationDocumentsScreen",
    kind: "detail",
    key: "landVerificationDocuments",
    page: "src/app/(portal)/land-leasing/verification-documents/page.tsx",
    route: "/land-leasing/verification-documents",
    pageFn: "LandVerificationDocumentsPage",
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
import { batch9 } from "@/features/workflows/batch9Configs";

export function ${s.exportName}() {
  return <${kindMap[s.kind]} config={batch9.${s.key}} />;
}
`;
  const full = path.join(root, s.file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, component);

  const page = `import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { ${s.exportName} } from "@/features/land/components/${s.exportName}";

export default async function ${s.pageFn}() {
  await assertPortalRouteAccess("${s.route}");
  return <${s.exportName} />;
}
`;
  const pageFull = path.join(root, s.page);
  fs.mkdirSync(path.dirname(pageFull), { recursive: true });
  fs.writeFileSync(pageFull, page);
}

console.log(`Wrote ${screens.length} Batch 9 screens + pages`);
