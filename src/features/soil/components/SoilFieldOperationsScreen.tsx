"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/hub/HubPrimitives";
import type { SoilBookingRecord } from "@/server/repositories/mock/hub-mocks";

type MetricCardProps = {
  label: string;
  value: string | number;
};

function MetricCard({ label, value }: MetricCardProps) {
  return (
    <div className="flex w-[120px] flex-col gap-2 rounded-xl border border-line bg-white p-3 shadow-card">
      <p className="text-[10px] font-semibold uppercase leading-[1.3] text-ink-muted">
        {label}
      </p>
      <p className="text-[28px] font-bold leading-normal text-ink">{value}</p>
    </div>
  );
}

type WorkflowStageProps = {
  label: string;
  count: string;
  isActive?: boolean;
};

function WorkflowStage({ label, count, isActive }: WorkflowStageProps) {
  return (
    <div
      className={`flex flex-1 flex-col gap-2 border-b-[3px] pb-3 ${
        isActive ? "border-[#ea580c]" : "border-line"
      }`}
    >
      <div className="flex items-center gap-2">
        <div
          className={`size-2 rounded-full ${
            isActive ? "bg-[#ea580c]" : "bg-[#64748b]"
          }`}
        />
        <p className="text-sm font-semibold text-ink">{label}</p>
      </div>
      <p className="text-xs font-medium text-ink-muted">{count}</p>
    </div>
  );
}

type QuickActionProps = {
  icon: React.ReactNode;
  label: string;
};

function QuickAction({ icon, label }: QuickActionProps) {
  return (
    <button className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink transition-colors hover:bg-gray-50">
      {icon}
      {label}
    </button>
  );
}

export function SoilFieldOperationsScreen({ rows }: { rows: SoilBookingRecord[] }) {
  const [searchQuery, setSearchQuery] = useState("");

  // Calculate metrics
  const metrics = useMemo(() => {
    const requested = rows.filter((r) => r.status === "Requested").length;
    const assigned = rows.filter((r) => r.status === "Assigned").length;
    const scheduled = rows.filter((r) => r.status === "Visit Scheduled").length;
    const completed = rows.filter((r) => r.status === "Test Completed").length;
    const reportReady = rows.filter((r) => r.status === "Report Ready").length;
    const shared = rows.filter((r) => r.status === "Shared").length;
    const unassigned = rows.filter((r) => r.assignee === "Unassigned").length;

    return {
      requested: requested + unassigned,
      assigned,
      scheduled,
      completed,
      reportReady,
      shared,
      unassigned,
    };
  }, [rows]);

  // Filter rows based on search
  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (row) =>
        row.bookingId.toLowerCase().includes(q) ||
        row.farmer.toLowerCase().includes(q) ||
        row.village.toLowerCase().includes(q) ||
        row.assignee.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q),
    );
  }, [searchQuery, rows]);

  return (
    <div className="flex w-full flex-col gap-8 p-8 font-geist" data-node-id="1:1797">
      {/* Top KPI Cards */}
      <div className="flex gap-3">
        <MetricCard label="Soil Tests Requested" value={metrics.requested} />
        <MetricCard label="Assigned Today" value={metrics.assigned} />
        <MetricCard label="Visit Scheduled" value={metrics.scheduled} />
        <MetricCard label="Tests Completed" value={metrics.completed} />
        <MetricCard label="Reports Generated" value={metrics.reportReady} />
        <MetricCard label="Shared with Farmers" value={`0${metrics.shared}`} />
        <MetricCard label="Unassigned Requests" value={`0${metrics.unassigned}`} />
      </div>

      {/* Workflow Lifecycle */}
      <div className="flex flex-col gap-4">
        <h2 className="text-base font-bold text-ink">Workflow Lifecycle</h2>
        <div className="flex gap-6 pb-3">
          <WorkflowStage label="Requested" count="08 Tasks" isActive />
          <WorkflowStage label="Assigned" count="18 Tasks" />
          <WorkflowStage label="Visit Scheduled" count="14 Tasks" />
          <WorkflowStage label="Test Completed" count="11 Tasks" />
          <WorkflowStage label="Report Generated" count="10 Tasks" />
          <WorkflowStage label="Shared with Farmer" count="09 Tasks" />
        </div>
      </div>

      {/* Active Field Tasks */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-ink">Active Field Tasks</h2>
          <div className="flex items-center gap-3">
            {/* Quick Actions */}
            <QuickAction
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="text-ink"
                >
                  <path
                    d="M8 3.33337V12.6667M3.33333 8H12.6667"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              }
              label="Assign Employee"
            />
            <QuickAction
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="text-ink"
                >
                  <path
                    d="M2 8H14M8 2L8 14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              }
              label="Reassign Visit"
            />
            <QuickAction
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="text-ink"
                >
                  <path
                    d="M8 3.33337V12.6667"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              }
              label="Generate ID"
            />
            <QuickAction
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="text-ink"
                >
                  <path
                    d="M8 3.33337V12.6667"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              }
              label="Push Report"
            />
            <QuickAction
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="text-ink"
                >
                  <circle
                    cx="8"
                    cy="8"
                    r="6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M8 5V9L10 11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              }
              label="Cancel Request"
            />
          </div>
        </div>

        {/* Search */}
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search farmer, employee, ID..."
          className="max-w-md rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-primary"
        />

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
                <th className="px-2 py-2 font-semibold">Farmer</th>
                <th className="px-2 py-2 font-semibold">Farm Location</th>
                <th className="px-2 py-2 font-semibold">Assigned Employee</th>
                <th className="px-2 py-2 font-semibold">Visit Date/Time</th>
                <th className="px-2 py-2 font-semibold">Status</th>
                <th className="px-2 py-2 font-semibold">Soil Test ID</th>
                <th className="px-2 py-2 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.bookingId} className="border-b border-line/70">
                  <td className="px-2 py-3">
                    <div>
                      <p className="font-semibold text-ink">{row.farmer}</p>
                      <p className="text-xs text-ink-muted">+91 98765 43210</p>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-ink-muted">{row.village}</td>
                  <td className="px-2 py-3 text-ink-muted">{row.assignee}</td>
                  <td className="px-2 py-3 text-ink-muted">{row.scheduledAt}</td>
                  <td className="px-2 py-3">
                    <StatusBadge
                      label={row.status}
                      tone={
                        row.status === "Requested"
                          ? "warn"
                          : row.status === "Report Ready"
                            ? "success"
                            : row.status === "Test Completed"
                              ? "info"
                              : "neutral"
                      }
                    />
                  </td>
                  <td className="px-2 py-3 text-ink-muted">
                    {row.assignee === "Unassigned" ? "—" : row.bookingId}
                  </td>
                  <td className="px-2 py-3">
                    <Link
                      href={
                        row.assignee === "Unassigned"
                          ? "/soil/assign-employee"
                          : `/soil/bookings/${row.bookingId}`
                      }
                      className="font-semibold text-brand-primary hover:underline"
                    >
                      {row.assignee === "Unassigned" ? "Assign Employee" : "View"}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
