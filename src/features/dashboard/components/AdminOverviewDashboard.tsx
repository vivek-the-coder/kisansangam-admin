"use client";

import Image from "next/image";
import Link from "next/link";

const ASSET = "/figma-assets/admin-overview-dashboard";

type MetricCardProps = {
  label: string;
  value: string;
  accent: string;
  trend?: string;
  badge?: { text: string; className: string; textClassName: string };
};

function MetricCard({ label, value, accent, trend, badge }: MetricCardProps) {
  return (
    <div className="flex h-[100px] min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card">
      <div className="flex min-h-0 flex-1 items-stretch">
        <div className="w-1 shrink-0 self-stretch" style={{ backgroundColor: accent }} />
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
          <p className="text-xs font-semibold uppercase text-ink-muted">{label}</p>
          <p className="text-2xl font-bold text-ink">{value}</p>
          {trend ? (
            <div className="flex items-center gap-1">
              <span className="relative block size-3.5">
                <Image src={`${ASSET}/arrow-up.svg`} alt="" fill className="object-contain" />
              </span>
              <p className="whitespace-nowrap text-xs font-semibold text-brand-accent">{trend}</p>
            </div>
          ) : null}
          {badge ? (
            <div className={`inline-flex rounded px-2 py-1 ${badge.className}`}>
              <p className={`whitespace-nowrap text-[11px] font-bold ${badge.textClassName}`}>
                {badge.text}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function RevenueTrendChart() {
  return (
    <div className="flex h-full min-w-0 flex-1 flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-soft">
      <p className="whitespace-nowrap text-base font-bold text-ink">Revenue Trend</p>
      <div className="flex h-[200px] w-full max-w-[480px] flex-col pt-2.5">
        <div className="relative min-h-0 w-full flex-1">
          <div className="absolute inset-x-0 top-0 border-t border-line" />
          <div className="absolute inset-x-0 top-1/4 border-t border-line" />
          <div className="absolute inset-x-0 top-1/2 border-t border-line" />
          <div className="absolute inset-x-0 top-3/4 border-t border-line" />
          <div className="absolute inset-x-0 bottom-0 border-t border-line" />
          <svg
            viewBox="0 0 500 200"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden
          >
            <polyline
              fill="none"
              stroke="#1b5e20"
              strokeWidth="3"
              points="0,150 100,130 200,110 300,80 400,60 500,30"
            />
            {[
              [0, 150],
              [100, 130],
              [200, 110],
              [300, 80],
              [400, 60],
              [500, 30],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#1b5e20" />
            ))}
          </svg>
        </div>
        <div className="flex w-full justify-between pt-2 text-[11px] font-normal text-ink-muted">
          {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month) => (
            <span key={month}>{month}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlatformActivityChart() {
  const bars = [
    { label: "New Farmers", height: 128, color: "#1b5e20" },
    { label: "Soil Tests", height: 104, color: "#795548" },
    { label: "Subs", height: 64, color: "#009688" },
    { label: "Land", height: 88, color: "#ff9800" },
    { label: "AI Rec", height: 144, color: "#2e7d32" },
  ];

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-soft">
      <p className="whitespace-nowrap text-base font-bold text-ink">Platform Activity</p>
      <div className="flex h-[200px] w-full items-end justify-between gap-2">
        {bars.map((bar) => (
          <div key={bar.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
            <div
              className="w-6 rounded-t"
              style={{ height: bar.height, backgroundColor: bar.color }}
            />
            <p className="w-full truncate text-center text-[10px] font-normal text-ink-muted">
              {bar.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

type UrgentAction = {
  text: string;
  accent: string;
  icon: string;
  href: string;
};

const URGENT_ACTIONS: UrgentAction[] = [
  {
    text: "38 soil tests pending assignment",
    accent: "#ff9800",
    icon: "test-tube.svg",
    href: "/soil/pending-assignments",
  },
  {
    text: "52 documents need verification",
    accent: "#ff9800",
    icon: "file-check.svg",
    href: "/users/pending-documents",
  },
  {
    text: "12 failed payments",
    accent: "#d32f2f",
    icon: "credit-card-urgent.svg",
    href: "/finance/failed-payments",
  },
  {
    text: "28 land listings pending approval",
    accent: "#fbc02d",
    icon: "map-pin.svg",
    href: "/land-leasing/pending-approvals",
  },
];

const QUICK_ACTIONS = [
  { label: "Add Employee", icon: "user-plus.svg", href: "/employees/add" },
  { label: "Assign Soil Test", icon: "calendar.svg", href: "/soil/assign-employee" },
  { label: "Verify Documents", icon: "shield-check.svg", href: "/users/pending-documents" },
  { label: "Export Revenue Report", icon: "file-spreadsheet.svg", href: "/finance" },
  { label: "Manage Subscriptions", icon: "credit-card-quick.svg", href: "/subscriptions" },
];

export function AdminOverviewDashboard() {
  return (
    <div
      className="flex w-full flex-col gap-6 p-4 font-geist sm:gap-8 sm:p-6 lg:p-8"
      data-node-id="1:84"
      data-name="Admin Overview Dashboard"
    >
      <div className="flex w-full flex-col gap-3">
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Total Farmers"
            value="12,450"
            accent="#1b5e20"
            trend="+12% this month"
          />
          <MetricCard
            label="Land listed"
            value="2,180"
            accent="#1b5e20"
            trend="+6% this month"
          />
          <MetricCard
            label="Premium Users"
            value="1,240"
            accent="#1b5e20"
            trend="+18% this month"
          />
          <MetricCard
            label="Monthly Revenue"
            value="₹1,22,500"
            accent="#1b5e20"
            trend="+15% this month"
          />
        </div>
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Pending Soil Tests"
            value="38"
            accent="#ff9800"
            badge={{
              text: "Needs assignment",
              className: "bg-status-warnBg",
              textClassName: "text-status-warn",
            }}
          />
          <MetricCard
            label="Completed Soil Tests"
            value="864"
            accent="#1b5e20"
            trend="+42 this week"
          />
          <MetricCard
            label="Active Land Leases"
            value="126"
            accent="#1b5e20"
            trend="+8 this month"
          />
          <MetricCard
            label="Pending Verifications"
            value="52"
            accent="#d32f2f"
            badge={{
              text: "Review required",
              className: "bg-status-dangerBg",
              textClassName: "text-status-danger",
            }}
          />
        </div>
      </div>

      <div className="flex h-auto w-full flex-col gap-6 lg:h-[340px] lg:flex-row">
        <RevenueTrendChart />
        <PlatformActivityChart />
      </div>

      <section className="flex w-full flex-col gap-4">
        <p className="text-base font-bold text-ink">Urgent Actions</p>
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
          {URGENT_ACTIONS.map((action) => (
            <Link
              key={action.text}
              href={action.href}
              className="flex min-w-0 items-stretch overflow-hidden rounded-lg border border-line bg-white text-left transition hover:border-brand-primary/40"
            >
              <div
                className="w-1 shrink-0 self-stretch"
                style={{ backgroundColor: action.accent }}
              />
              <div className="flex min-w-0 flex-1 items-center gap-3 p-3">
                <span className="relative block size-[18px] shrink-0">
                  <Image
                    src={`${ASSET}/${action.icon}`}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </span>
                <p className="min-w-0 flex-1 text-sm font-semibold text-ink">{action.text}</p>
                <span className="relative block size-4 shrink-0">
                  <Image
                    src={`${ASSET}/chevron-right.svg`}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex w-full flex-col gap-4">
        <p className="whitespace-nowrap text-base font-bold text-ink">Quick Admin Actions</p>
        <div className="flex flex-wrap gap-3">
          {QUICK_ACTIONS.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 shadow-soft transition hover:border-brand-primary/40"
            >
              <span className="relative block size-4 shrink-0">
                <Image
                  src={`${ASSET}/${action.icon}`}
                  alt=""
                  fill
                  className="object-contain"
                />
              </span>
              <span className="whitespace-nowrap text-[13px] font-semibold text-brand-primary">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
