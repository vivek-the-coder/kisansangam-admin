import { CatalogHub } from "./CatalogHub";
import type { DataEntityRecord } from "@/server/repositories/mock/hub-mocks";

export function AiRecommendationRulesHub({ rows }: { rows: DataEntityRecord[] }) {
  return (
    <CatalogHub
      nodeId="1:5426"
      title="AI Recommendation Rules"
      addLabel="Add Rule"
      addHref="/data/ai-rules/edit-weights"
      editHref="/data/ai-rules/review"
      rows={rows}
      searchPlaceholder="Search rule, version..."
    />
  );
}
