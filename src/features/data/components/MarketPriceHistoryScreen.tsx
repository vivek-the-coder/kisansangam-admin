"use client";

import { DedicatedQueueScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch56 } from "@/features/workflows/batch56Configs";

export function MarketPriceHistoryScreen() {
  return <DedicatedQueueScreen config={batch56.marketPriceHistory} />;
}
