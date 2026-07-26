import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LandLeaseDetailScreen } from "@/features/land/components/LandLeaseDetailScreen";

type Props = { params: Promise<{ listingId: string }> };

export default async function LandLeaseDetailPage({ params }: Props) {
  await params;
  await assertPortalRouteAccess("/land-leasing");
  return <LandLeaseDetailScreen />;
}
