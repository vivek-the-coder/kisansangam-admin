import { CatalogHub } from "./CatalogHub";
import type { DataEntityRecord } from "@/server/repositories/mock/hub-mocks";

export function CropDatabaseHub({ rows }: { rows: DataEntityRecord[] }) {
  return (
    <CatalogHub
      nodeId="1:3374"
      title="Crop Catalog"
      addLabel="Add Crop"
      addHref="/data/crops/add"
      editHref="/data/crops/edit/demo"
      rows={rows}
      searchPlaceholder="Search crop, season..."
    />
  );
}
