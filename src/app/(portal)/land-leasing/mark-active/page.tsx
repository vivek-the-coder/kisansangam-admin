import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LandMarkActiveScreen } from "@/features/land/components/LandMarkActiveScreen";

export default async function LandMarkActivePage() {
  await assertPortalRouteAccess("/land-leasing/mark-active");
  return <LandMarkActiveScreen />;
}
