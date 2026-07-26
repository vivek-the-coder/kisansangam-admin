import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LanguageRequestReviewScreen } from "@/features/data/components/LanguageRequestReviewScreen";

export default async function LanguageRequestReviewPage() {
  await assertPortalRouteAccess("/data/language/request-review");
  return <LanguageRequestReviewScreen />;
}
