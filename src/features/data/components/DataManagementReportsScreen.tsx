"use client";

import Link from "next/link";
import { StatusBadge } from "@/components/hub/HubPrimitives";

type DataModuleCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  lastUpdated: string;
  status: "Updated" | "Needs Review" | "Live" | "Active";
  actionLabel: string;
  actionHref: string;
};

function DataModuleCard({
  icon,
  title,
  description,
  lastUpdated,
  status,
  actionLabel,
  actionHref,
}: DataModuleCardProps) {
  const statusColors = {
    Updated: { bg: "#e8f5e9", text: "#2e7d32" },
    "Needs Review": { bg: "#fff3e0", text: "#ef6c00" },
    Live: { bg: "#e1f5fe", text: "#0277bd" },
    Active: { bg: "#e8f5e9", text: "#2e7d32" },
  };

  const statusColor = statusColors[status] || statusColors.Updated;

  return (
    <div className="flex flex-1 flex-col gap-4 rounded-xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f6fa]">
          {icon}
        </div>
        <div
          className="flex items-center gap-1.5 rounded-md px-2 py-1"
          style={{ backgroundColor: statusColor.bg }}
        >
          {status === "Live" && (
            <div className="size-1.5 rounded-full bg-[#0277bd]" />
          )}
          <span
            className="text-xs font-semibold"
            style={{ color: statusColor.text }}
          >
            {status}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-base font-bold text-ink">{title}</h3>
        <p className="line-clamp-2 text-[13px] leading-[1.5] text-ink-muted">
          {description}
        </p>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-xs text-[#9ca3af]">{lastUpdated}</p>
        <Link
          href={actionHref}
          className="rounded-md border border-line px-3 py-1.5 text-[13px] font-semibold text-brand-primary hover:bg-gray-50"
        >
          {actionLabel}
        </Link>
      </div>
    </div>
  );
}

type ReportCardProps = {
  title: string;
  icon: React.ReactNode;
};

function ReportCard({ title, icon }: ReportCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-center gap-3">
        <div className="flex size-8 items-center justify-center">{icon}</div>
        <p className="text-sm font-bold text-ink">{title}</p>
      </div>
      <div className="flex gap-2">
        <button className="rounded-md border border-[#ef4444] px-3 py-1.5 text-xs font-semibold text-[#ef4444] hover:bg-red-50">
          PDF
        </button>
        <button className="rounded-md border border-[#10b981] px-3 py-1.5 text-xs font-semibold text-[#10b981] hover:bg-green-50">
          EXCEL
        </button>
        <button className="rounded-md border border-[#0ea5e9] px-3 py-1.5 text-xs font-semibold text-[#0ea5e9] hover:bg-blue-50">
          CSV
        </button>
      </div>
    </div>
  );
}

export function DataManagementReportsScreen() {
  return (
    <div className="flex w-full flex-col gap-10 p-8 font-geist" data-node-id="1:2385">
      {/* Real-Time Data & App Content */}
      <section className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M17 5H3C1.89543 5 1 5.89543 1 7V17C1 18.1046 1.89543 19 3 19H17C18.1046 19 19 18.1046 19 17V7C19 5.89543 18.1046 5 17 5Z"
              stroke="#111827"
              strokeWidth="1.5"
            />
            <path d="M1 9H19" stroke="#111827" strokeWidth="1.5" />
            <path
              d="M10 1V5"
              stroke="#111827"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <h2 className="text-lg font-bold text-ink">
            Real-Time Data & App Content
          </h2>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-4 gap-5">
          <DataModuleCard
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 2L10 10M10 10L14 14M10 10L6 14"
                  stroke="#2e7d32"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            }
            title="Crop Database"
            description="Crop names, suitability data and growth stages"
            lastUpdated="Last updated: Today"
            status="Updated"
            actionLabel="Manage"
            actionHref="/data/crops"
          />
          <DataModuleCard
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect
                  x="2"
                  y="4"
                  width="16"
                  height="3"
                  stroke="#2e7d32"
                  strokeWidth="1.5"
                />
                <rect
                  x="2"
                  y="9"
                  width="16"
                  height="3"
                  stroke="#2e7d32"
                  strokeWidth="1.5"
                />
                <rect
                  x="2"
                  y="14"
                  width="16"
                  height="3"
                  stroke="#2e7d32"
                  strokeWidth="1.5"
                />
              </svg>
            }
            title="Soil Database"
            description="Soil types, NPK thresholds and soil health rules"
            lastUpdated="Last updated: Yesterday"
            status="Updated"
            actionLabel="Manage"
            actionHref="/data/soil"
          />
          <DataModuleCard
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 2C10 2 8 4 8 6C8 8 9 9 10 9C11 9 12 8 12 6C12 4 10 2 10 2Z"
                  stroke="#ef6c00"
                  strokeWidth="1.5"
                />
                <path
                  d="M14 7C14 7 13 8.5 13 10C13 11.5 13.5 12 14 12C14.5 12 15 11.5 15 10C15 8.5 14 7 14 7Z"
                  stroke="#ef6c00"
                  strokeWidth="1.5"
                />
                <path
                  d="M6 7C6 7 5 8.5 5 10C5 11.5 5.5 12 6 12C6.5 12 7 11.5 7 10C7 8.5 6 7 6 7Z"
                  stroke="#ef6c00"
                  strokeWidth="1.5"
                />
              </svg>
            }
            title="Fertilizer Guide"
            description="Fertilizer types, quantity and schedules"
            lastUpdated="Last updated: 5 days ago"
            status="Needs Review"
            actionLabel="Update"
            actionHref="/data/fertilizer"
          />
          <DataModuleCard
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M2 16L8 10L12 14L18 4"
                  stroke="#0277bd"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M14 4H18V8"
                  stroke="#0277bd"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            }
            title="Market Prices"
            description="Mandi prices and crop price trends"
            lastUpdated="Last sync: 10 min ago"
            status="Live"
            actionLabel="Sync"
            actionHref="/data/market-prices"
          />
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-4 gap-5">
          <DataModuleCard
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 2C10 2 12 6 12 8C12 10 11 11 10 11C9 11 8 10 8 8C8 6 10 2 10 2Z"
                  stroke="#2e7d32"
                  strokeWidth="1.5"
                />
                <circle cx="10" cy="15" r="3" stroke="#2e7d32" strokeWidth="1.5" />
              </svg>
            }
            title="Weather Alert Rules"
            description="Rain, heat, cold and wind alert rules"
            lastUpdated="Operational"
            status="Active"
            actionLabel="Manage"
            actionHref="/data/weather-alerts"
          />
          <DataModuleCard
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect
                  x="2"
                  y="2"
                  width="16"
                  height="16"
                  rx="2"
                  stroke="#2e7d32"
                  strokeWidth="1.5"
                />
                <path d="M6 8H14M6 12H10" stroke="#2e7d32" strokeWidth="1.5" />
              </svg>
            }
            title="Notification Templates"
            description="SMS, email and app notification messages"
            lastUpdated="Global templates"
            status="Active"
            actionLabel="Edit"
            actionHref="/data/notifications"
          />
          <DataModuleCard
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="8" stroke="#8b5cf6" strokeWidth="1.5" />
                <path
                  d="M7 10H13M10 7V13"
                  stroke="#8b5cf6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            }
            title="Language Content"
            description="English, Hindi and Gujarati app content"
            lastUpdated="118n ready"
            status="Active"
            actionLabel="Manage"
            actionHref="/data/language"
          />
          <DataModuleCard
            icon={
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="8" stroke="#2e7d32" strokeWidth="1.5" />
                <path
                  d="M10 6V10L13 12"
                  stroke="#2e7d32"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            }
            title="AI Recommendation Rules"
            description="Crop suitability, yield and profit model settings"
            lastUpdated="Model v2.4"
            status="Active"
            actionLabel="Review"
            actionHref="/data/ai-rules"
          />
        </div>
      </section>

      {/* Reports & Records */}
      <section className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M12 2H4C3.46957 2 2.96086 2.21071 2.58579 2.58579C2.21071 2.96086 2 3.46957 2 4V16C2 16.5304 2.21071 17.0391 2.58579 17.4142C2.96086 17.7893 3.46957 18 4 18H16C16.5304 18 17.0391 17.7893 17.4142 17.4142C17.7893 17.0391 18 16.5304 18 16V6L12 2Z"
              stroke="#111827"
              strokeWidth="1.5"
            />
          </svg>
          <h2 className="text-lg font-bold text-ink">Reports & Records</h2>
        </div>

        <div className="grid grid-cols-4 gap-5">
          <ReportCard
            title="Farmer Registration Report"
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 2H3C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V5L10 2Z"
                  stroke="#10b981"
                  strokeWidth="1.5"
                />
              </svg>
            }
          />
          <ReportCard
            title="Subscription Report"
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 2H3C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V5L10 2Z"
                  stroke="#10b981"
                  strokeWidth="1.5"
                />
              </svg>
            }
          />
          <ReportCard
            title="Revenue Report"
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 2H3C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V5L10 2Z"
                  stroke="#10b981"
                  strokeWidth="1.5"
                />
              </svg>
            }
          />
          <ReportCard
            title="Soil Test Report"
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 2H3C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V5L10 2Z"
                  stroke="#10b981"
                  strokeWidth="1.5"
                />
              </svg>
            }
          />
          <ReportCard
            title="Employee Performance Report"
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 2H3C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V5L10 2Z"
                  stroke="#10b981"
                  strokeWidth="1.5"
                />
              </svg>
            }
          />
          <ReportCard
            title="Land Leasing Report"
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 2H3C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V5L10 2Z"
                  stroke="#10b981"
                  strokeWidth="1.5"
                />
              </svg>
            }
          />
          <ReportCard
            title="AI Recommendation Usage"
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 2H3C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V5L10 2Z"
                  stroke="#10b981"
                  strokeWidth="1.5"
                />
              </svg>
            }
          />
          <ReportCard
            title="Market Price Usage Report"
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M10 2H3C2.44772 2 2 2.44772 2 3V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V5L10 2Z"
                  stroke="#10b981"
                  strokeWidth="1.5"
                />
              </svg>
            }
          />
        </div>
      </section>

      {/* Data Sync Activity */}
      <section className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-soft">
        <div className="flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8" stroke="#111827" strokeWidth="1.5" />
            <path
              d="M10 6V10L13 12"
              stroke="#111827"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <h2 className="text-base font-bold text-ink">Data Sync Activity</h2>
        </div>

        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
              <th className="px-2 py-2 font-semibold">Module</th>
              <th className="px-2 py-2 font-semibold">Last Updated</th>
              <th className="px-2 py-2 font-semibold">Updated By</th>
              <th className="px-2 py-2 font-semibold">Status</th>
              <th className="px-2 py-2 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line/70">
              <td className="px-2 py-3 font-semibold text-ink">Market Prices</td>
              <td className="px-2 py-3 text-ink-muted">10 min ago</td>
              <td className="px-2 py-3 text-ink-muted">System API</td>
              <td className="px-2 py-3">
                <StatusBadge label="Live" tone="info" />
              </td>
              <td className="px-2 py-3">
                <Link
                  href="/data/market-prices"
                  className="font-semibold text-brand-primary hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
            <tr className="border-b border-line/70">
              <td className="px-2 py-3 font-semibold text-ink">Fertilizer Guide</td>
              <td className="px-2 py-3 text-ink-muted">5 days ago</td>
              <td className="px-2 py-3 text-ink-muted">Data Admin</td>
              <td className="px-2 py-3">
                <StatusBadge label="Needs Review" tone="warn" />
              </td>
              <td className="px-2 py-3">
                <Link
                  href="/data/fertilizer"
                  className="font-semibold text-brand-primary hover:underline"
                >
                  Update
                </Link>
              </td>
            </tr>
            <tr className="border-b border-line/70">
              <td className="px-2 py-3 font-semibold text-ink">Crop Database</td>
              <td className="px-2 py-3 text-ink-muted">Today</td>
              <td className="px-2 py-3 text-ink-muted">Data Admin</td>
              <td className="px-2 py-3">
                <StatusBadge label="Updated" tone="success" />
              </td>
              <td className="px-2 py-3">
                <Link
                  href="/data/crops"
                  className="font-semibold text-brand-primary hover:underline"
                >
                  View
                </Link>
              </td>
            </tr>
            <tr className="border-b border-line/70">
              <td className="px-2 py-3 font-semibold text-ink">
                Notification Templates
              </td>
              <td className="px-2 py-3 text-ink-muted">Yesterday</td>
              <td className="px-2 py-3 text-ink-muted">Admin</td>
              <td className="px-2 py-3">
                <StatusBadge label="Active" tone="success" />
              </td>
              <td className="px-2 py-3">
                <Link
                  href="/data/notifications"
                  className="font-semibold text-brand-primary hover:underline"
                >
                  Edit
                </Link>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
