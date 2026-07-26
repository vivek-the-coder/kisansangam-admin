import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LandRejectedSuccessScreen } from "@/features/land/components/LandRejectedSuccessScreen";

export default async function LandRejectedSuccessPage() {
  await assertPortalRouteAccess("/land-leasing/rejected-success");
  return <LandRejectedSuccessScreen />;
}
