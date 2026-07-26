import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { AddWeatherAlertRuleScreen } from "@/features/data/components/AddWeatherAlertRuleScreen";

export default async function WeatherAlertsAddPage() {
  await assertPortalRouteAccess("/data/weather-alerts/add");
  return <AddWeatherAlertRuleScreen />;
}
