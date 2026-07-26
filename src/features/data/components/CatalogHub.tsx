"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  HubMetricCard,
  HubSectionCard,
  HubTableFilter,
  StatusBadge,
} from "@/components/hub/HubPrimitives";
import type { DataEntityRecord } from "@/server/repositories/mock/hub-mocks";

export function CatalogHub({
  nodeId,
  title,
  addLabel,
  addHref,
  editHref,
  rows,
  searchPlaceholder = "Search…",
}: {
  nodeId: string;
  title: string;
  addLabel: string;
  addHref?: string;
  editHref?: string;
  rows: DataEntityRecord[];
  searchPlaceholder?: string;
}) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (row) =>
        row.id.toLowerCase().includes(q) ||
        row.name.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q),
    );
  }, [query, rows]);

  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id={nodeId}>
      <div className="flex gap-3">
        <HubMetricCard label="Total Records" value={String(rows.length)} />
        <HubMetricCard
          label="Active"
          value={String(rows.filter((r) => r.status === "Active").length)}
        />
        <HubMetricCard
          label="Draft"
          value={String(rows.filter((r) => r.status === "Draft").length)}
          accent="#fbc02d"
        />
      </div>
      <HubSectionCard
        title={title}
        action={
          addHref ? (
            <Link
              href={addHref}
              className="rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white"
            >
              {addLabel}
            </Link>
          ) : (
            <button
              type="button"
              className="rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white"
            >
              {addLabel}
            </button>
          )
        }
      >
        <div className="mb-4">
          <HubTableFilter
            value={query}
            onChange={setQuery}
            placeholder={searchPlaceholder}
          />
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
              {["ID", "Name", "Category", "Updated", "Status", "Action"].map((h) => (
                <th key={h} className="px-2 py-2 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id} className="border-b border-line/70">
                <td className="px-2 py-3 font-semibold">{row.id}</td>
                <td className="px-2 py-3">{row.name}</td>
                <td className="px-2 py-3 text-ink-muted">{row.category}</td>
                <td className="px-2 py-3 text-ink-muted">{row.updatedAt}</td>
                <td className="px-2 py-3">
                  <StatusBadge
                    label={row.status}
                    tone={
                      row.status === "Active"
                        ? "success"
                        : row.status === "Draft"
                          ? "warn"
                          : "neutral"
                    }
                  />
                </td>
                <td className="px-2 py-3 font-semibold text-brand-primary">
                  {editHref ? <Link href={editHref}>Edit</Link> : "Edit"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </HubSectionCard>
    </div>
  );
}
