import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LandDownloadAgreementScreen } from "@/features/land/components/LandDownloadAgreementScreen";

export default async function LandDownloadAgreementPage() {
  await assertPortalRouteAccess("/land-leasing/download-agreement");
  return <LandDownloadAgreementScreen />;
}
