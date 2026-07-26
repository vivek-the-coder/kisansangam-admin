"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/hub/HubPrimitives";
import type { LandListingRecord } from "@/server/repositories/mock/hub-mocks";

type MetricCardProps = {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  iconBg: string;
};

function MetricCard({ icon, label, value, iconBg }: MetricCardProps) {
  return (
    <div className="flex flex-1 flex-col items-center gap-3 rounded-xl border border-line bg-white p-4 shadow-card">
      <div
        className="flex size-12 items-center justify-center rounded-full"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>
      <div className="flex flex-col items-center gap-1">
        <p className="text-2xl font-bold text-ink">{value}</p>
        <p className="text-xs font-semibold text-ink-muted">{label}</p>
      </div>
    </div>
  );
}

type FilterTabProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

function FilterTab({ label, isActive, onClick }: FilterTabProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
        isActive
          ? "bg-brand-primary text-white"
          : "bg-white text-ink hover:bg-gray-50"
      }`}
    >
      {label}
    </button>
  );
}

const FILTER_TABS = [
  "All",
  "Pending Verification",
  "Listed",
  "Lease Requested",
  "Agreement Generated",
  "Active",
  "Rejected",
] as const;

type FilterType = (typeof FILTER_TABS)[number];

export function LandLeasingManagementScreen({
  rows,
}: {
  rows: LandListingRecord[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  // Calculate metrics
  const metrics = useMemo(() => {
    const activeListings = rows.length;
    const pendingApprovals = rows.filter((r) => r.status === "Pending").length;
    const leaseRequests = rows.filter((r) => r.status === "Pending").length;
    const activeLeases = rows.filter((r) => r.status === "Active").length;
    const agreements = rows.filter((r) => r.status === "Approved").length;
    const rejected = rows.filter((r) => r.status === "Rejected").length;

    return {
      activeListings,
      pendingApprovals,
      leaseRequests,
      activeLeases,
      agreements,
      rejected,
    };
  }, [rows]);

  // Filter rows
  const filteredRows = useMemo(() => {
    let filtered = rows;

    // Apply status filter
    if (activeFilter !== "All") {
      const filterMap: Record<string, string[]> = {
        "Pending Verification": ["Pending"],
        Listed: ["Pending"],
        "Lease Requested": ["Pending"],
        "Agreement Generated": ["Approved"],
        Active: ["Active"],
        Rejected: ["Rejected"],
      };
      const statuses = filterMap[activeFilter] || [];
      filtered = filtered.filter((r) => statuses.includes(r.status));
    }

    // Apply search filter
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (row) =>
          row.owner.toLowerCase().includes(q) ||
          row.village.toLowerCase().includes(q) ||
          row.listingId.toLowerCase().includes(q),
      );
    }

    return filtered;
  }, [rows, activeFilter, searchQuery]);

  return (
    <div className="flex w-full flex-col gap-8 p-8 font-geist" data-node-id="1:2078">
      {/* Top KPI Cards */}
      <div className="flex gap-4">
        <MetricCard
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          label="Active Listings"
          value={metrics.activeListings}
          iconBg="#10b981"
        />
        <MetricCard
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
              <path d="M12 6V12L16 14" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          }
          label="Pending Approvals"
          value={metrics.pendingApprovals}
          iconBg="#f59e0b"
        />
        <MetricCard
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          label="Lease Requests"
          value={metrics.leaseRequests}
          iconBg="#3b82f6"
        />
        <MetricCard
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.7088 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.76489 14.1003 1.98232 16.07 2.86"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M22 4L12 14.01L9 11.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          }
          label="Active Leases"
          value={metrics.activeLeases}
          iconBg="#10b981"
        />
        <MetricCard
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
                stroke="white"
                strokeWidth="2"
              />
            </svg>
          }
          label="Agreements"
          value={metrics.agreements}
          iconBg="#8b5cf6"
        />
        <MetricCard
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2" />
              <path d="M15 9L9 15M9 9L15 15" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          }
          label="Rejected"
          value={metrics.rejected}
          iconBg="#ef4444"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {FILTER_TABS.map((tab) => (
          <FilterTab
            key={tab}
            label={tab}
            isActive={activeFilter === tab}
            onClick={() => setActiveFilter(tab)}
          />
        ))}
      </div>

      {/* Listings Table */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-soft">
        <div className="flex items-center gap-3">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search owner, location..."
            className="flex-1 max-w-md rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-primary"
          />
          <select className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-primary">
            <option>All Status</option>
            <option>Pending</option>
            <option>Active</option>
            <option>Rejected</option>
          </select>
          <button className="rounded-lg border border-brand-primary bg-white px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-primary hover:text-white">
            Export
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
                <th className="px-2 py-2 font-semibold">Land Owner</th>
                <th className="px-2 py-2 font-semibold">Location</th>
                <th className="px-2 py-2 font-semibold">Land Size</th>
                <th className="px-2 py-2 font-semibold">Rent</th>
                <th className="px-2 py-2 font-semibold">Soil Type</th>
                <th className="px-2 py-2 font-semibold">Verification</th>
                <th className="px-2 py-2 font-semibold">Lease Status</th>
                <th className="px-2 py-2 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr
                  key={row.listingId}
                  className={`border-b border-line/70 ${
                    row.status === "Pending" ? "bg-green-50/30" : ""
                  }`}
                >
                  <td className="px-2 py-3 font-semibold text-ink">{row.owner}</td>
                  <td className="px-2 py-3 text-ink-muted">{row.village}</td>
                  <td className="px-2 py-3 text-ink-muted">{row.acres}</td>
                  <td className="px-2 py-3 text-ink-muted">₹15,000/mo</td>
                  <td className="px-2 py-3 text-ink-muted">Black Soil</td>
                  <td className="px-2 py-3">
                    <StatusBadge
                      label={row.status === "Pending" ? "PENDING" : "VERIFIED"}
                      tone={row.status === "Pending" ? "warn" : "success"}
                    />
                  </td>
                  <td className="px-2 py-3">
                    <StatusBadge
                      label={
                        row.status === "Pending"
                          ? "LEASE REQUESTED"
                          : row.status === "Active"
                            ? "ACTIVE"
                            : "VERIFICATION"
                      }
                      tone={
                        row.status === "Active"
                          ? "success"
                          : row.status === "Pending"
                            ? "info"
                            : "neutral"
                      }
                    />
                  </td>
                  <td className="px-2 py-3">
                    <Link
                      href={`/land-leasing/leases/${row.listingId}`}
                      className="font-semibold text-brand-primary hover:underline"
                    >
                      {row.status === "Pending" ? "Approve" : row.status === "Active" ? "Agreement" : "Verify"}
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
