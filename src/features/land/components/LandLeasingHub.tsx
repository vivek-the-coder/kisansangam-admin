"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  HubMetricCard,
  HubSectionCard,
  HubTableFilter,
  StatusBadge,
} from "@/components/hub/HubPrimitives";
import type { LandListingRecord } from "@/server/repositories/mock/hub-mocks";

export function LandLeasingHub({ rows }: { rows: LandListingRecord[] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (row) =>
        row.listingId.toLowerCase().includes(q) ||
        row.owner.toLowerCase().includes(q) ||
        row.village.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q),
    );
  }, [query, rows]);

  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id="1:2078">
      <div className="flex gap-3">
        <Link href="/land-leasing/pending-approvals" className="flex-1">
          <HubMetricCard
            label="Pending Approvals"
            value={String(rows.filter((r) => r.status === "Pending").length)}
            accent="#fbc02d"
          />
        </Link>
        <HubMetricCard
          label="Active Leases"
          value={String(rows.filter((r) => r.status === "Active").length)}
        />
        <HubMetricCard label="Listings" value={String(rows.length)} />
      </div>
      <HubSectionCard title="Land Listings">
        <div className="mb-4">
          <HubTableFilter
            value={query}
            onChange={setQuery}
            placeholder="Search listing, village, owner..."
          />
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
              {["Listing", "Owner", "Village", "Acres", "Status", "Action"].map((h) => (
                <th key={h} className="px-2 py-2 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.listingId} className="border-b border-line/70">
                <td className="px-2 py-3 font-semibold">{row.listingId}</td>
                <td className="px-2 py-3">{row.owner}</td>
                <td className="px-2 py-3 text-ink-muted">{row.village}</td>
                <td className="px-2 py-3">{row.acres}</td>
                <td className="px-2 py-3">
                  <StatusBadge
                    label={row.status}
                    tone={
                      row.status === "Pending"
                        ? "warn"
                        : row.status === "Rejected"
                          ? "danger"
                          : "success"
                    }
                  />
                </td>
                <td className="px-2 py-3 font-semibold text-brand-primary">
                  <Link href="/land-leasing/leases/demo">
                    {row.status === "Pending" ? "Review" : "View"}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </HubSectionCard>
    </div>
  );
}
