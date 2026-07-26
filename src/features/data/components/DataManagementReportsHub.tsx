"use client";

import Link from "next/link";
import { HubMetricCard, HubSectionCard } from "@/components/hub/HubPrimitives";

const MODULES = [
  { href: "/data/crops", title: "Crop Database", body: "Crops, seasons and agronomic metadata" },
  { href: "/data/soil", title: "Soil Database", body: "Soil types and suitability rules" },
  {
    href: "/data/fertilizer",
    title: "Fertilizer Guide",
    body: "Crop–soil fertilizer recommendation rules",
  },
  {
    href: "/data/market-prices",
    title: "Market Prices",
    body: "Mandi prices and alert thresholds",
  },
  {
    href: "/data/weather-alerts",
    title: "Weather Alert Rules",
    body: "Weather-driven farmer notifications",
  },
  {
    href: "/data/notifications",
    title: "Notification Templates",
    body: "Push and inbox message templates",
  },
  {
    href: "/data/language",
    title: "Language Content",
    body: "EN / HI / GU content strings",
  },
  {
    href: "/data/ai-rules",
    title: "AI Recommendation Rules",
    body: "Weights, versions and policies",
  },
];

export function DataManagementReportsHub() {
  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id="1:2385">
      <div className="flex gap-3">
        <HubMetricCard label="Content Modules" value="8" />
        <HubMetricCard label="Active Rules" value="126" />
        <HubMetricCard label="Needs Review" value="14" accent="#ef6c00" />
      </div>
      <HubSectionCard title="Data Management Modules">
        <div className="grid grid-cols-2 gap-3">
          {MODULES.map((mod) => (
            <Link
              key={mod.href}
              href={mod.href}
              className="rounded-xl border border-line bg-brand-page px-4 py-4 transition hover:border-brand-primary"
            >
              <p className="text-sm font-bold text-ink">{mod.title}</p>
              <p className="mt-1 text-xs text-ink-muted">{mod.body}</p>
            </Link>
          ))}
        </div>
      </HubSectionCard>
    </div>
  );
}
