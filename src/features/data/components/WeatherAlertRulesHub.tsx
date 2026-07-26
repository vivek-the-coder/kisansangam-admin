import { CatalogHub } from "./CatalogHub";
import type { DataEntityRecord } from "@/server/repositories/mock/hub-mocks";

export function WeatherAlertRulesHub({ rows }: { rows: DataEntityRecord[] }) {
  return (
    <CatalogHub
      nodeId="1:4559"
      title="Weather Alert Rules"
      addLabel="Add Rule"
      addHref="/data/weather-alerts/add"
      editHref="/data/weather-alerts/edit"
      rows={rows}
      searchPlaceholder="Search alert rule..."
    />
  );
}
