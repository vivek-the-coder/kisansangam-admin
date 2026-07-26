import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { EditWeatherAlertRuleScreen } from "@/features/data/components/EditWeatherAlertRuleScreen";

export default async function WeatherAlertsEditPage() {
  await assertPortalRouteAccess("/data/weather-alerts/edit");
  return <EditWeatherAlertRuleScreen />;
}
