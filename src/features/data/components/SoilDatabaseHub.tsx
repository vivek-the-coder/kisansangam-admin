import { CatalogHub } from "./CatalogHub";
import type { DataEntityRecord } from "@/server/repositories/mock/hub-mocks";

export function SoilDatabaseHub({ rows }: { rows: DataEntityRecord[] }) {
  return (
    <CatalogHub
      nodeId="1:3636"
      title="Soil Type Catalog"
      addLabel="Add Soil Type"
      addHref="/data/soil/add"
      editHref="/data/soil/edit-rule"
      rows={rows}
      searchPlaceholder="Search soil type..."
    />
  );
}
