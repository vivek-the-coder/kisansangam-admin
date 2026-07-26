import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LandRejectScreen } from "@/features/land/components/LandRejectScreen";

export default async function LandRejectPage() {
  await assertPortalRouteAccess("/land-leasing/reject");
  return <LandRejectScreen />;
}
