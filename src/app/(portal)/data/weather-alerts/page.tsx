import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { WeatherAlertRulesManagementScreen } from "@/features/data/components/WeatherAlertRulesManagementScreen";

export default async function DataWeatherAlertsPage() {
  await assertPortalRouteAccess("/data/weather-alerts");
  return <WeatherAlertRulesManagementScreen />;
}
