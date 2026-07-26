import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { LanguageAutoFillScreen } from "@/features/data/components/LanguageAutoFillScreen";

export default async function LanguageAutoFillPage() {
  await assertPortalRouteAccess("/data/language/auto-fill");
  return <LanguageAutoFillScreen />;
}
