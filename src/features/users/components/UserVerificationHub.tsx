"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  HubMetricCard,
  HubSectionCard,
  HubTableFilter,
  StatusBadge,
} from "@/components/hub/HubPrimitives";
import type { VerificationRecord } from "@/server/repositories/mock/hub-mocks";

export function UserVerificationHub({ rows }: { rows: VerificationRecord[] }) {
  const [query, setQuery] = useState("");
  const pending = rows.filter((r) => r.status === "Pending").length;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (row) =>
        row.farmerName.toLowerCase().includes(q) ||
        row.phone.toLowerCase().includes(q) ||
        row.district.toLowerCase().includes(q) ||
        row.document.toLowerCase().includes(q),
    );
  }, [query, rows]);

  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id="1:1467">
      <div className="flex gap-3">
        <Link href="/users/pending-documents" className="flex-1">
          <HubMetricCard label="Pending Reviews" value={String(pending)} accent="#ef6c00" />
        </Link>
        <HubMetricCard
          label="Verified"
          value={String(rows.filter((r) => r.status === "Verified").length)}
        />
        <HubMetricCard label="Total Queue" value={String(rows.length)} />
      </div>
      <HubSectionCard
        title="Documents Pending Verification"
        action={
          <Link
            href="/users/pending-documents"
            className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink"
          >
            Open Queue
          </Link>
        }
      >
        <div className="mb-4">
          <HubTableFilter
            value={query}
            onChange={setQuery}
            placeholder="Search farmer, phone, district..."
          />
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
              {["Farmer", "Phone", "District", "Documents", "Submitted", "Status", "Action"].map(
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
              <tr key={row.phone} className="border-b border-line/70">
                <td className="px-2 py-3 font-semibold">{row.farmerName}</td>
                <td className="px-2 py-3 text-ink-muted">{row.phone}</td>
                <td className="px-2 py-3">{row.district}</td>
                <td className="px-2 py-3 text-ink-muted">{row.document}</td>
                <td className="px-2 py-3 text-ink-muted">{row.submittedAt}</td>
                <td className="px-2 py-3">
                  <StatusBadge
                    label={row.status}
                    tone={
                      row.status === "Verified"
                        ? "success"
                        : row.status === "Rejected"
                          ? "danger"
                          : "warn"
                    }
                  />
                </td>
                <td className="px-2 py-3 font-semibold text-brand-primary">
                  <Link href="/users/profile/demo">Review</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </HubSectionCard>
    </div>
  );
}
