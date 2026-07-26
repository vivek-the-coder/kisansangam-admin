"use client";

import { DedicatedDetailScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch9 } from "@/features/workflows/batch9Configs";

export function LandDocumentsScreen() {
  return <DedicatedDetailScreen config={batch9.landDocuments} />;
}
