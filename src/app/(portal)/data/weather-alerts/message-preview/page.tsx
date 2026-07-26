import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { WeatherMessagePreviewScreen } from "@/features/data/components/WeatherMessagePreviewScreen";

export default async function WeatherAlertsMessagePreviewPage() {
  await assertPortalRouteAccess("/data/weather-alerts/message-preview");
  return <WeatherMessagePreviewScreen />;
}
