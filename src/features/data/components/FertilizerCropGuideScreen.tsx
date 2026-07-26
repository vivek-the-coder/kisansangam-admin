"use client";

import { DedicatedDetailScreen } from "@/features/workflows/DedicatedWorkflowScreens";
import { batch56 } from "@/features/workflows/batch56Configs";

export function FertilizerCropGuideScreen() {
  return <DedicatedDetailScreen config={batch56.fertilizerCropGuide} />;
}
