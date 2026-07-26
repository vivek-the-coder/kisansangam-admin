"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  HubMetricCard,
  HubSectionCard,
  HubTableFilter,
  StatusBadge,
} from "@/components/hub/HubPrimitives";
import type { SubscriptionRecord } from "@/server/repositories/mock/hub-mocks";

const statusTone = {
  Paid: "success",
  Pending: "warn",
  Failed: "danger",
  "N/A": "neutral",
} as const;

const planTone = {
  "Premium Yearly": "warn",
  "Premium Monthly": "warn",
  "Free Plan": "neutral",
} as const;

type Props = {
  summary: Record<string, string>;
  rows: SubscriptionRecord[];
};

export function SubscriptionManagementHub({ summary, rows }: Props) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (row) =>
        row.userName.toLowerCase().includes(q) ||
        row.mobile.toLowerCase().includes(q) ||
        row.plan.toLowerCase().includes(q) ||
        row.invoice.toLowerCase().includes(q),
    );
  }, [query, rows]);

  return (
    <div className="flex w-full flex-col gap-8 p-8 font-geist" data-node-id="1:832">
      <div className="grid w-full grid-cols-6 gap-3">
        <HubMetricCard label="Active Subscriptions" value={summary.active!} accent="#1565c0" />
        <HubMetricCard label="Monthly Plan Users" value={summary.monthly!} accent="#00897b" />
        <HubMetricCard label="Yearly Plan Users" value={summary.yearly!} accent="#6a1b9a" />
        <HubMetricCard label="Expiring Soon" value={summary.expiring!} accent="#ef6c00" />
        <HubMetricCard label="Failed Payments" value={summary.failed!} accent="#d32f2f" />
        <HubMetricCard label="Free Users" value={summary.free!} accent="#78909c" />
      </div>

      <div className="grid w-full grid-cols-[1.6fr_1fr] gap-4">
        <HubSectionCard
          title="Subscription Records"
          action={
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink"
              >
                All Plans
              </button>
              <button
                type="button"
                className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink"
              >
                Filter
              </button>
            </div>
          }
        >
          <div className="mb-4">
            <HubTableFilter
              value={query}
              onChange={setQuery}
              placeholder="Search subscriber, invoice, mobile..."
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
                  {["User", "Mobile", "Plan", "Amount", "Status", "Renewal", "Invoice", "Action"].map(
                    (h) => (
                      <th key={h} className="px-2 py-2 font-semibold">
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr key={`${row.userName}-${row.invoice}`} className="border-b border-line/70">
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-2">
                        {row.avatarSrc ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={row.avatarSrc}
                            alt=""
                            width={28}
                            height={28}
                            className="size-7 rounded-full object-cover"
                          />
                        ) : (
                          <span className="size-7 rounded-full bg-[#efebe9]" />
                        )}
                        <span className="font-semibold text-ink">{row.userName}</span>
                      </div>
                    </td>
                    <td className="px-2 py-3 text-ink-muted">{row.mobile}</td>
                    <td className="px-2 py-3">
                      <StatusBadge label={row.plan} tone={planTone[row.plan]} />
                    </td>
                    <td className="px-2 py-3 font-semibold">{row.amount}</td>
                    <td className="px-2 py-3">
                      <StatusBadge label={row.status} tone={statusTone[row.status]} />
                    </td>
                    <td className="px-2 py-3 text-ink-muted">{row.renewal}</td>
                    <td className="px-2 py-3 font-semibold text-[#1565c0]">{row.invoice}</td>
                    <td className="px-2 py-3 font-semibold text-brand-primary">
                      <Link href="/subscriptions/manage/demo">{row.action}</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-ink-muted">Showing 1-5 of 1,240 subscribers</p>
        </HubSectionCard>

        <div className="flex flex-col gap-4">
          <HubSectionCard title="Plan Distribution">
            <div className="flex items-center gap-4">
              <div
                className="relative size-28 rounded-full"
                style={{
                  background:
                    "conic-gradient(#90a4ae 0 78%, #00897b 78% 90%, #6a1b9a 90% 100%)",
                }}
              >
                <div className="absolute inset-5 flex flex-col items-center justify-center rounded-full bg-white">
                  <p className="text-sm font-bold">12.4k</p>
                  <p className="text-[10px] text-ink-muted">Total</p>
                </div>
              </div>
              <div className="space-y-2 text-xs font-medium">
                <p>Free Users — 11,210</p>
                <p>Premium Monthly — 640</p>
                <p>Premium Yearly — 600</p>
              </div>
            </div>
          </HubSectionCard>

          <HubSectionCard title="Subscription Timeline">
            <p className="mb-3 text-sm font-semibold text-ink">Vivek Patel</p>
            <ol className="space-y-3 border-l border-line pl-4 text-sm">
              {[
                "Premium Yearly purchased",
                "Payment successful via UPI",
                "Invoice INV-00124 generated",
                "Renewal due 12 Jan 2027",
              ].map((event, index) => (
                <li key={event} className="relative">
                  <span
                    className={`absolute -left-[21px] top-1 size-2.5 rounded-full ${
                      index < 3 ? "bg-[#1565c0]" : "bg-[#cfd8dc]"
                    }`}
                  />
                  {event}
                </li>
              ))}
            </ol>
          </HubSectionCard>
        </div>
      </div>
    </div>
  );
}
