"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  HubMetricCard,
  HubSectionCard,
  HubTableFilter,
  StatusBadge,
} from "@/components/hub/HubPrimitives";
import type { EmployeeRecord } from "@/server/repositories/mock/hub-mocks";

export function EmployeeManagementHub({ rows }: { rows: EmployeeRecord[] }) {
  const [query, setQuery] = useState("");
  const active = rows.filter((r) => r.status === "Active").length;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (row) =>
        row.name.toLowerCase().includes(q) ||
        row.code.toLowerCase().includes(q) ||
        row.role.toLowerCase().includes(q) ||
        row.district.toLowerCase().includes(q),
    );
  }, [query, rows]);

  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id="1:1163">
      <div className="flex gap-3">
        <HubMetricCard label="Total Employees" value={String(rows.length)} />
        <HubMetricCard label="Active" value={String(active)} />
        <HubMetricCard
          label="Open Assignments"
          value={String(rows.reduce((sum, r) => sum + r.assignments, 0))}
          accent="#ef6c00"
        />
      </div>
      <HubSectionCard
        title="Employee Directory"
        action={
          <Link
            href="/employees/add"
            className="rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white"
          >
            Add Employee
          </Link>
        }
      >
        <div className="mb-4">
          <HubTableFilter
            value={query}
            onChange={setQuery}
            placeholder="Search employee, code, district..."
          />
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
              {["Name", "Code", "Role", "District", "Assignments", "Status"].map((h) => (
                <th key={h} className="px-2 py-2 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.code} className="border-b border-line/70">
                <td className="px-2 py-3 font-semibold">{row.name}</td>
                <td className="px-2 py-3 text-ink-muted">{row.code}</td>
                <td className="px-2 py-3">{row.role}</td>
                <td className="px-2 py-3 text-ink-muted">{row.district}</td>
                <td className="px-2 py-3">{row.assignments}</td>
                <td className="px-2 py-3">
                  <StatusBadge
                    label={row.status}
                    tone={row.status === "Active" ? "success" : "neutral"}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </HubSectionCard>
    </div>
  );
}
