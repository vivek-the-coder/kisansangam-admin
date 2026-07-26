import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LandVerificationDocumentsScreen } from "@/features/land/components/LandVerificationDocumentsScreen";

export default async function LandVerificationDocumentsPage() {
  await assertPortalRouteAccess("/land-leasing/verification-documents");
  return <LandVerificationDocumentsScreen />;
}
