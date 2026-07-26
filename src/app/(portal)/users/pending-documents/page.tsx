import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { DocumentsPendingVerificationScreen } from "@/features/users/components/DocumentsPendingVerificationScreen";

export default async function UsersPendingDocumentsPage() {
  await assertPortalRouteAccess("/users/pending-documents");
  return <DocumentsPendingVerificationScreen />;
}
