import { CatalogHub } from "./CatalogHub";
import type { DataEntityRecord } from "@/server/repositories/mock/hub-mocks";

export function MarketPricesHub({ rows }: { rows: DataEntityRecord[] }) {
  return (
    <CatalogHub
      nodeId="1:4220"
      title="Market Price Records"
      addLabel="Add Price"
      addHref="/data/market-prices/edit"
      editHref="/data/market-prices/edit"
      rows={rows}
      searchPlaceholder="Search commodity, mandi..."
    />
  );
}
