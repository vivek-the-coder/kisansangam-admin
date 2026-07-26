import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import { WeatherSaveSuccessScreen } from "@/features/data/components/WeatherSaveSuccessScreen";

export default async function WeatherAlertsSaveSuccessPage() {
  await assertPortalRouteAccess("/data/weather-alerts/save-success");
  return <WeatherSaveSuccessScreen />;
}
