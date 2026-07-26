import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LandLeaseDetailScreen } from "@/features/land/components/LandLeaseDetailScreen";

export default async function LandLeaseDetailPage() {
  await assertPortalRouteAccess("/land-leasing/leases/demo");
  return <LandLeaseDetailScreen />;
}
