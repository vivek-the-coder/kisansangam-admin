import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import {
  PendingLandApprovalsScreen,
  defaultPendingLandApprovalsData,
} from "@/features/land/components/PendingLandApprovalsScreen";

export default async function PendingLandApprovalsPage() {
  await assertPortalRouteAccess("/land-leasing/pending-approvals");
  return <PendingLandApprovalsScreen data={defaultPendingLandApprovalsData} />;
}
