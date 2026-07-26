import { CatalogHub } from "./CatalogHub";
import type { DataEntityRecord } from "@/server/repositories/mock/hub-mocks";

export function LanguageContentHub({ rows }: { rows: DataEntityRecord[] }) {
  return (
    <CatalogHub
      nodeId="1:5177"
      title="Language Content Strings"
      addLabel="Add String"
      addHref="/data/language/add"
      editHref="/data/language/auto-fill"
      rows={rows}
      searchPlaceholder="Search key, locale..."
    />
  );
}
