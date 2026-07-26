import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LanguageMarkReviewedScreen } from "@/features/data/components/LanguageMarkReviewedScreen";

export default async function LanguageMarkReviewedPage() {
  await assertPortalRouteAccess("/data/language/mark-reviewed");
  return <LanguageMarkReviewedScreen />;
}
