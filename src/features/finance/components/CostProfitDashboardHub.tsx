"use client";

import {
  HubMetricCard,
  HubSectionCard,
} from "@/components/hub/HubPrimitives";
import type { CostProfitRow } from "@/server/repositories/mock/hub-mocks";

type Props = {
  summary: Record<string, string>;
  margins: CostProfitRow[];
};

export function CostProfitDashboardHub({ summary, margins }: Props) {
  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id="1:2753">
      <div className="grid w-full grid-cols-4 gap-3">
        <HubMetricCard label="Total Operating Cost" value={summary.totalCost!} accent="#d32f2f" />
        <HubMetricCard label="Field Operations" value={summary.fieldOps!} accent="#ef6c00" />
        <HubMetricCard label="Gross Margin" value={summary.grossMargin!} />
        <HubMetricCard label="Net Margin" value={summary.netMargin!} hint="This month" />
      </div>
      <div className="grid w-full grid-cols-4 gap-3">
        <HubMetricCard label="Platform" value={summary.platform!} accent="#5d4037" />
        <HubMetricCard label="Support" value={summary.support!} accent="#5d4037" />
        <HubMetricCard label="Marketing" value={summary.marketing!} accent="#5d4037" />
        <HubMetricCard label="Other" value={summary.other!} accent="#5d4037" />
      </div>

      <HubSectionCard title="Margin by Category">
        <div className="mb-6 flex h-[220px] items-end justify-around gap-4 px-6">
          {margins.map((row) => {
            const costN = Number(row.cost.replace(/[^\d]/g, "") || "0");
            const revN = Number(row.revenue.replace(/[^\d]/g, "") || "0");
            return (
              <div key={row.category} className="flex flex-col items-center gap-2">
                <div className="flex items-end gap-1">
                  <div
                    className="w-6 rounded-t bg-[#ef9a9a]"
                    style={{ height: Math.max(16, costN / 8000) }}
                  />
                  <div
                    className="w-6 rounded-t bg-[#1b5e20]"
                    style={{ height: Math.max(16, revN / 8000) }}
                  />
                </div>
                <p className="max-w-[90px] text-center text-[10px] text-ink-muted">
                  {row.category}
                </p>
              </div>
            );
          })}
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
              {["Category", "Cost", "Revenue", "Margin", "Margin %"].map((h) => (
                <th key={h} className="px-2 py-2 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {margins.map((row) => (
              <tr key={row.category} className="border-b border-line/70">
                <td className="px-2 py-3 font-semibold">{row.category}</td>
                <td className="px-2 py-3 text-[#c62828]">{row.cost}</td>
                <td className="px-2 py-3 text-brand-primary">{row.revenue}</td>
                <td className="px-2 py-3 font-semibold">{row.margin}</td>
                <td className="px-2 py-3 text-ink-muted">{row.marginPct}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </HubSectionCard>
    </div>
  );
}
