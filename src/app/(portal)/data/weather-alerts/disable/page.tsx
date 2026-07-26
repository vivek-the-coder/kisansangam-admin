import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { DisableWeatherRuleScreen } from "@/features/data/components/DisableWeatherRuleScreen";

export default async function WeatherAlertsDisablePage() {
  await assertPortalRouteAccess("/data/weather-alerts/disable");
  return <DisableWeatherRuleScreen />;
}
