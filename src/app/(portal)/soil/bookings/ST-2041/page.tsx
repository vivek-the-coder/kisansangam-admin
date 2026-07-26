import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import {
  SoilOperationDetailScreen,
  defaultSoilOperationDetailData,
} from "@/features/soil/components/SoilOperationDetailScreen";

export default async function SoilBookingDetailPage() {
  await assertPortalRouteAccess("/soil/bookings/ST-2041");
  return <SoilOperationDetailScreen data={defaultSoilOperationDetailData} />;
}
