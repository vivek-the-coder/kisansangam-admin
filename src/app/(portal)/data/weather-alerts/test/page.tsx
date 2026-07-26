import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { TestWeatherAlertScreen } from "@/features/data/components/TestWeatherAlertScreen";

export default async function WeatherAlertsTestPage() {
  await assertPortalRouteAccess("/data/weather-alerts/test");
  return <TestWeatherAlertScreen />;
}
