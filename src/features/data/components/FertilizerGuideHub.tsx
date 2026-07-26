import { CatalogHub } from "./CatalogHub";
import type { DataEntityRecord } from "@/server/repositories/mock/hub-mocks";

export function FertilizerGuideHub({ rows }: { rows: DataEntityRecord[] }) {
  return (
    <CatalogHub
      nodeId="1:3914"
      title="Fertilizer Rules"
      addLabel="Add Rule"
      addHref="/data/fertilizer/add"
      editHref="/data/fertilizer/edit"
      rows={rows}
      searchPlaceholder="Search fertilizer, crop..."
    />
  );
}
