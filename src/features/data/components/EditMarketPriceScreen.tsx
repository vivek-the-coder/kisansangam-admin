"use client";

import { DedicatedFormScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch56 } from "@/features/workflows/batch56Configs";

export function EditMarketPriceScreen() {
  return <DedicatedFormScreen config={batch56.editMarketPrice} />;
}
