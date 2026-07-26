import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LandApproveScreen } from "@/features/land/components/LandApproveScreen";

export default async function LandApprovePage() {
  await assertPortalRouteAccess("/land-leasing/approve");
  return <LandApproveScreen />;
}
