import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LanguageContentManagementScreen } from "@/features/data/components/LanguageContentManagementScreen";

export default async function DataLanguagePage() {
  await assertPortalRouteAccess("/data/language");
  return <LanguageContentManagementScreen />;
}
