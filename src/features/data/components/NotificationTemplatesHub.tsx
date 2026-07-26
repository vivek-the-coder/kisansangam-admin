import { CatalogHub } from "./CatalogHub";
import type { DataEntityRecord } from "@/server/repositories/mock/hub-mocks";

export function NotificationTemplatesHub({ rows }: { rows: DataEntityRecord[] }) {
  return (
    <CatalogHub
      nodeId="1:4909"
      title="Notification Templates"
      addLabel="Add Template"
      addHref="/data/notifications/add"
      editHref="/data/notifications/edit"
      rows={rows}
      searchPlaceholder="Search template..."
    />
  );
}
