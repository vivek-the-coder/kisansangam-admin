import { assertPortalRouteAccess } from "@/server/auth/route-guard";
import {
  SoilOperationDetailScreen,
  defaultSoilOperationDetailData,
} from "@/features/soil/components/SoilOperationDetailScreen";

type Props = { params: Promise<{ bookingId: string }> };

export default async function SoilBookingDetailPage({ params }: Props) {
  const { bookingId } = await params;
  await assertPortalRouteAccess("/soil");
  return (
    <SoilOperationDetailScreen
      data={{
        ...defaultSoilOperationDetailData,
        bookingId: bookingId || defaultSoilOperationDetailData.bookingId,
      }}
    />
  );
}
