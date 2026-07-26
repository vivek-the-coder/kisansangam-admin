import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LandApprovalSuccessScreen } from "@/features/land/components/LandApprovalSuccessScreen";

export default async function LandApprovalSuccessPage() {
  await assertPortalRouteAccess("/land-leasing/approval-success");
  return <LandApprovalSuccessScreen />;
}
