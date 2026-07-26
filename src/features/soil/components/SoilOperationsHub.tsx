"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  HubMetricCard,
  HubSectionCard,
  HubTableFilter,
  StatusBadge,
} from "@/components/hub/HubPrimitives";
import type { SoilBookingRecord } from "@/server/repositories/mock/hub-mocks";

export function SoilOperationsHub({ rows }: { rows: SoilBookingRecord[] }) {
  const [query, setQuery] = useState("");
  const requested = rows.filter((r) => r.status === "Requested").length;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (row) =>
        row.bookingId.toLowerCase().includes(q) ||
        row.farmer.toLowerCase().includes(q) ||
        row.village.toLowerCase().includes(q) ||
        row.assignee.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q),
    );
  }, [query, rows]);

  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id="1:1797">
      <div className="flex gap-3">
        <Link href="/soil/pending-assignments" className="flex-1">
          <HubMetricCard label="Pending Assignment" value={String(requested)} accent="#ef6c00" />
        </Link>
        <HubMetricCard label="Active Bookings" value={String(rows.length)} />
        <HubMetricCard
          label="Reports Ready"
          value={String(rows.filter((r) => r.status === "Report Ready").length)}
        />
      </div>
      <HubSectionCard
        title="Soil Testing Field Queue"
        action={
          <Link
            href="/soil/create-task"
            className="rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white"
          >
            Create Task
          </Link>
        }
      >
        <div className="mb-4">
          <HubTableFilter
            value={query}
            onChange={setQuery}
            placeholder="Search booking, farmer, employee..."
          />
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
              {["Booking", "Farmer", "Village", "Status", "Assignee", "Scheduled", "Action"].map(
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
              <tr key={row.bookingId} className="border-b border-line/70">
                <td className="px-2 py-3 font-semibold">{row.bookingId}</td>
                <td className="px-2 py-3">{row.farmer}</td>
                <td className="px-2 py-3 text-ink-muted">{row.village}</td>
                <td className="px-2 py-3">
                  <StatusBadge
                    label={row.status}
                    tone={
                      row.status === "Requested"
                        ? "warn"
                        : row.status === "Report Ready"
                          ? "success"
                          : "info"
                    }
                  />
                </td>
                <td className="px-2 py-3 text-ink-muted">{row.assignee}</td>
                <td className="px-2 py-3 text-ink-muted">{row.scheduledAt}</td>
                <td className="px-2 py-3 font-semibold text-brand-primary">
                  <Link
                    href={
                      row.assignee === "Unassigned"
                        ? "/soil/assign-employee"
                        : "/soil/bookings/ST-2041"
                    }
                  >
                    {row.assignee === "Unassigned" ? "Assign" : "View"}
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
