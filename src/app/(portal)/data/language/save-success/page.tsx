import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LanguageSaveSuccessScreen } from "@/features/data/components/LanguageSaveSuccessScreen";

export default async function LanguageSaveSuccessPage() {
  await assertPortalRouteAccess("/data/language/save-success");
  return <LanguageSaveSuccessScreen />;
}
