"use client";

import Image from "next/image";
import Link from "next/link";
import type { CostProfitDashboardData } from "@/server/repositories/mock/cost-profit-mocks";

const ASSET = "/figma-assets/cost-and-profit-dashboard";
const CHART = `${ASSET}/charts`;

const BAR_HEIGHTS: Array<{ revenue: number; cost: number }> = [
  { revenue: 60, cost: 37.33 },
  { revenue: 77.33, cost: 45.33 },
  { revenue: 96, cost: 56 },
  { revenue: 118.7, cost: 73.33 },
  { revenue: 140, cost: 85.33 },
  { revenue: 145, cost: 98.67 },
];

const SOURCE_STATUS = {
  "High Margin": "bg-[#e8f5e9] text-[#2e7d32]",
  "Medium Margin": "bg-[#fff3e0] text-[#e65100]",
  "Needs Optimization": "bg-[#ffebee] text-[#c62828]",
} as const;

const PRODUCTIVITY = {
  High: "bg-[#e8f5e9] text-[#2e7d32]",
  Good: "bg-[#e8f5e9] text-[#2e7d32]",
  Medium: "bg-[#fff3e0] text-[#e65100]",
  Review: "bg-[#ffebee] text-[#c62828]",
} as const;

const MONTH_STATUS = {
  Healthy: "bg-[#e8f5e9] text-[#2e7d32]",
  Stable: "bg-[#fff3e0] text-[#e65100]",
} as const;

const ALERT_TONE = {
  warn: {
    bg: "bg-[#fff3e0]",
    border: "border-[rgba(239,108,0,0.19)]",
  },
  info: {
    bg: "bg-[#e1f5fe]",
    border: "border-[rgba(2,119,189,0.19)]",
  },
  success: {
    bg: "bg-[#e8f5e9]",
    border: "border-[rgba(46,125,50,0.19)]",
  },
  danger: {
    bg: "bg-[#ffebee]",
    border: "border-[rgba(198,40,40,0.19)]",
  },
  neutral: {
    bg: "bg-[#f5f7f5]",
    border: "border-[rgba(75,85,99,0.19)]",
  },
} as const;

const HINT_COLOR = {
  success: "text-[#2e7d32]",
  warn: "text-[#ef6c00]",
  muted: "text-[#9ca3af]",
} as const;

const FOOTER_ACTIONS = [
  { label: "Export Cost Report", href: "#" },
  { label: "Export Profit Report", href: "#" },
  { label: "Download Monthly P&L", href: "#" },
  { label: "View Failed Payments", href: "/finance" },
  { label: "View High-Cost Operations", href: "/soil" },
] as const;

type Props = {
  data: CostProfitDashboardData;
};

function IconBox({ src, bg }: { src: string; bg: string }) {
  return (
    <div
      className="flex size-8 shrink-0 items-center justify-center rounded-lg"
      style={{ backgroundColor: bg }}
    >
      <span className="relative block size-4">
        <Image src={src} alt="" fill className="object-contain" />
      </span>
    </div>
  );
}

function KpiCard({
  label,
  value,
  hintStrong,
  hintMuted,
  icon,
  iconBg,
  hintTone,
}: CostProfitDashboardData["kpis"][number]) {
  return (
    <div className="flex h-[130px] min-w-0 flex-1 flex-col gap-3 rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-[0px_4px_6px_rgba(0,0,0,0.03)]">
      <div className="flex w-full items-center justify-between">
        <p className="whitespace-nowrap text-[13px] font-medium text-[#4b5563]">{label}</p>
        <IconBox src={icon} bg={iconBg} />
      </div>
      <p className="whitespace-nowrap text-2xl font-bold text-[#1f2937]">{value}</p>
      <div className="flex items-center gap-1 whitespace-nowrap text-xs">
        <p className={`font-semibold ${HINT_COLOR[hintTone]}`}>{hintStrong}</p>
        <p className="font-normal text-[#9ca3af]">{hintMuted}</p>
      </div>
    </div>
  );
}

function MonthlyTrend({
  months,
}: {
  months: CostProfitDashboardData["monthlyTrend"];
}) {
  return (
    <section className="flex w-full flex-col gap-6 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0px_4px_6px_rgba(0,0,0,0.03)]">
      <div className="flex w-full items-center justify-between">
        <h2 className="whitespace-nowrap text-lg font-bold text-black">
          Revenue vs Cost — Monthly Trend
        </h2>
        <div className="flex items-start gap-5">
          <span className="flex items-center gap-2 text-xs text-[#4b5563]">
            <span className="size-3 rounded-[2px] bg-[#2e7d32]" />
            Revenue
          </span>
          <span className="flex items-center gap-2 text-xs text-[#4b5563]">
            <span className="size-3 rounded-[2px] bg-[#795548]" />
            Cost
          </span>
          <span className="flex items-center gap-2 text-xs text-[#4b5563]">
            <span className="relative h-0 w-4">
              <Image
                src={`${CHART}/profit-line.svg`}
                alt=""
                width={16}
                height={2}
                className="absolute inset-x-0 top-[-2px] h-0.5 w-full object-contain"
              />
            </span>
            Profit
          </span>
        </div>
      </div>
      <div className="relative flex h-[240px] w-full items-end gap-12">
        {months.map((row, i) => {
          const bars = BAR_HEIGHTS[i]!;
          return (
            <div key={row.month} className="flex min-w-0 flex-1 flex-col items-center gap-3">
              <div className="flex h-[150px] items-end gap-1">
                <div
                  className="w-6 rounded-t bg-[#2e7d32]"
                  style={{ height: bars.revenue }}
                />
                <div
                  className="w-6 rounded-t bg-[#795548]"
                  style={{ height: bars.cost }}
                />
              </div>
              <p className="text-xs text-[#9ca3af]">{row.month}</p>
            </div>
          );
        })}
        <svg
          className="pointer-events-none absolute inset-x-0 top-0 h-[150px] w-full"
          viewBox="0 0 600 150"
          preserveAspectRatio="none"
          aria-hidden
        >
          <polyline
            fill="none"
            stroke="#1b5e20"
            strokeWidth="2"
            points="50,115 150,100 250,85 350,70 450,50 550,35"
          />
        </svg>
      </div>
    </section>
  );
}

function CostBreakdown({
  items,
}: {
  items: CostProfitDashboardData["costBreakdown"];
}) {
  return (
    <div className="flex w-full items-start gap-6">
      <section className="flex w-[440px] shrink-0 flex-col gap-5 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0px_4px_6px_rgba(0,0,0,0.03)]">
        <h2 className="whitespace-nowrap text-lg font-bold text-black">Cost Breakdown</h2>
        <div className="relative flex h-[344px] w-full items-center justify-center">
          <div className="relative size-[200px]">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "conic-gradient(#1b5e20 0 43%, #795548 43% 68%, #0277bd 68% 78%, #ef6c00 78% 86%, #5d4037 86% 92%, #9ca3af 92% 96%, #1f2937 96% 100%)",
              }}
            />
            <div className="absolute inset-[28px] flex flex-col items-center justify-center rounded-full bg-white">
              <p className="text-xs text-[#9ca3af]">Total Cost</p>
              <p className="text-xl font-bold text-black">₹74,200</p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex min-w-0 flex-1 flex-col gap-3 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.03)]">
        <div className="flex w-full flex-col gap-2">
          {items.map((item, index) => (
            <div
              key={item.label}
              className={`flex w-full items-center justify-between rounded-lg p-3 ${
                index === 0 ? "bg-[#f5f7f5]" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className="size-2 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: item.color }}
                />
                <p className="whitespace-nowrap text-sm font-medium text-black">{item.label}</p>
              </div>
              <div className="flex items-center gap-4 whitespace-nowrap">
                <p className="text-sm font-semibold text-black">{item.amount}</p>
                <p className="text-xs text-[#9ca3af]">{item.pct}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex w-full items-start rounded-lg bg-[#e8f5e9] p-3">
          <p className="w-full text-center text-xs font-medium text-[#2e7d32]">
            Employee and field operations are the largest cost drivers.
          </p>
        </div>
      </section>
    </div>
  );
}

export function CostProfitDashboardScreen({ data }: Props) {
  const kpiRows = [data.kpis.slice(0, 4), data.kpis.slice(4, 8)];

  return (
    <div
      className="flex w-full flex-col gap-8 p-8 font-geist"
      data-node-id="1:2753"
      data-name="cost-and-profit-dashboard"
    >
      <div className="flex w-full flex-col gap-4">
        {kpiRows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex h-[130px] w-full items-start gap-4">
            {row.map((kpi) => (
              <KpiCard key={kpi.label} {...kpi} />
            ))}
          </div>
        ))}
      </div>

      <MonthlyTrend months={data.monthlyTrend} />
      <CostBreakdown items={data.costBreakdown} />

      <section className="flex w-full flex-col gap-5 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0px_4px_6px_rgba(0,0,0,0.03)]">
        <h2 className="whitespace-nowrap text-lg font-bold text-black">
          Profit by Revenue Source
        </h2>
        <div className="flex w-full flex-col">
          <div className="flex w-full rounded-lg bg-[#f5f7f5] px-4 py-3 text-[13px] font-semibold text-[#4b5563]">
            <p className="min-w-0 flex-1">Revenue Source</p>
            <p className="w-[120px] shrink-0 text-right">Revenue</p>
            <p className="w-[120px] shrink-0 text-right">Cost</p>
            <p className="w-[120px] shrink-0 text-right">Profit</p>
            <p className="w-[100px] shrink-0 text-right">Margin</p>
            <p className="w-[160px] shrink-0 text-right">Status</p>
          </div>
          {data.sources.map((row) => (
            <div
              key={row.source}
              className="flex w-full items-center border border-[#e5e7eb] p-4"
            >
              <p className="min-w-0 flex-1 text-sm font-medium text-black">{row.source}</p>
              <p className="w-[120px] shrink-0 text-right text-sm font-semibold text-black">
                {row.revenue}
              </p>
              <p className="w-[120px] shrink-0 text-right text-sm text-[#795548]">{row.cost}</p>
              <p className="w-[120px] shrink-0 text-right text-sm font-semibold text-[#2e7d32]">
                {row.profit}
              </p>
              <p className="w-[100px] shrink-0 text-right text-sm text-black">{row.margin}</p>
              <div className="flex w-[160px] shrink-0 items-start justify-end">
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase whitespace-nowrap ${SOURCE_STATUS[row.status]}`}
                >
                  {row.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex w-full flex-col gap-5 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0px_4px_6px_rgba(0,0,0,0.03)]">
        <h2 className="whitespace-nowrap text-lg font-bold text-black">
          Soil Testing Unit Economics
        </h2>
        <div className="flex w-full items-start gap-8">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <div className="flex w-full flex-wrap content-start items-start gap-4">
              {[
                { label: "Tests completed", value: data.soilEconomics.testsCompleted },
                { label: "Avg revenue/test", value: data.soilEconomics.avgRevenue },
                { label: "Avg cost/test", value: data.soilEconomics.avgCost },
                { label: "Avg profit/test", value: data.soilEconomics.avgProfit },
              ].map((tile) => (
                <div
                  key={tile.label}
                  className="flex w-[180px] shrink-0 flex-col items-start rounded-lg bg-[#f5f7f5] p-4"
                >
                  <p className="text-xs text-[#9ca3af]">{tile.label}</p>
                  <p className="text-lg font-bold text-black">{tile.value}</p>
                </div>
              ))}
            </div>
            <div className="flex w-full items-start gap-3">
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-xs text-[#9ca3af]">Total Revenue</p>
                <p className="text-xl font-bold text-black">
                  {data.soilEconomics.totalRevenue}
                </p>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-xs text-[#9ca3af]">Total Cost</p>
                <p className="text-xl font-bold text-[#795548]">
                  {data.soilEconomics.totalCost}
                </p>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-xs text-[#9ca3af]">Profit</p>
                <p className="text-xl font-bold text-[#2e7d32]">{data.soilEconomics.profit}</p>
              </div>
            </div>
          </div>

          <div className="flex w-[400px] shrink-0 flex-col gap-4">
            <p className="whitespace-nowrap text-sm font-semibold text-black">
              Cost Per Test Breakdown
            </p>
            <div className="flex w-full flex-col gap-3">
              {data.soilEconomics.perTest.map((bar) => (
                <div key={bar.label} className="flex w-full flex-col gap-1.5">
                  <div className="flex w-full items-start justify-between whitespace-nowrap text-xs">
                    <p className="text-[#4b5563]">{bar.label}</p>
                    <p className="font-semibold text-black">{bar.value}</p>
                  </div>
                  <div className="flex h-1.5 w-full overflow-hidden rounded-[3px] bg-[#e5e7eb]">
                    <div
                      className="h-full shrink-0 bg-[#5d4037]"
                      style={{ width: bar.widthPx }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex w-full flex-col gap-2 rounded-lg border border-[#fbc02d] bg-[#fff9c4] p-4">
              <div className="flex items-center gap-2">
                <span className="relative block size-4 shrink-0">
                  <Image
                    src={`${ASSET}/lightbulb.svg`}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </span>
                <p className="whitespace-nowrap text-[13px] font-bold text-[#f57f17]">
                  Improvement Opportunity
                </p>
              </div>
              <p className="w-[373px] text-xs leading-normal text-[#7f4c19]">
                Assign nearby visits together to reduce travel cost per soil test. This can
                improve margin by up to 12%.
              </p>
            </div>
            <div className="flex w-full items-start gap-3">
              <Link
                href="/soil"
                className="flex min-w-0 flex-1 items-start justify-center rounded-lg border border-[#1b5e20] py-2.5 text-[13px] font-semibold text-[#1b5e20]"
              >
                View Operations
              </Link>
              <button
                type="button"
                className="flex min-w-0 flex-1 items-start justify-center rounded-lg border border-[#1b5e20] py-2.5 text-[13px] font-semibold text-[#1b5e20]"
              >
                Export Report
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="flex w-full flex-col gap-5 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0px_4px_6px_rgba(0,0,0,0.03)]">
        <h2 className="whitespace-nowrap text-lg font-bold text-black">
          Employee Cost & Productivity
        </h2>
        <div className="flex w-full flex-col">
          <div className="flex w-full rounded-lg bg-[#f5f7f5] px-4 py-3 text-[13px] font-semibold text-[#4b5563]">
            <p className="w-[180px] shrink-0">Employee</p>
            <p className="min-w-0 flex-1">Role</p>
            <p className="w-[120px] shrink-0">District</p>
            <p className="w-[120px] shrink-0 text-right">Monthly Cost</p>
            <p className="w-20 shrink-0 text-right">Tasks</p>
            <p className="w-[100px] shrink-0 text-right">Cost/Task</p>
            <p className="w-[100px] shrink-0 text-center">Productivity</p>
            <p className="w-20 shrink-0 text-right">Action</p>
          </div>
          {data.employees.map((row) => (
            <div
              key={row.name}
              className="flex w-full items-center border border-[#e5e7eb] p-4"
            >
              <div className="flex w-[180px] shrink-0 items-center gap-3">
                {row.avatarSrc ? (
                  <span className="relative block size-8 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={row.avatarSrc} alt="" fill className="object-cover" />
                  </span>
                ) : (
                  <span className="block size-8 shrink-0 rounded-2xl bg-[#efebe9]" />
                )}
                <p className="whitespace-nowrap text-sm font-semibold text-black">{row.name}</p>
              </div>
              <p className="min-w-0 flex-1 text-sm text-[#4b5563]">{row.role}</p>
              <p className="w-[120px] shrink-0 text-sm text-[#4b5563]">{row.district}</p>
              <p className="w-[120px] shrink-0 text-right text-sm text-black">{row.monthlyCost}</p>
              <p className="w-20 shrink-0 text-right text-sm text-black">{row.tasks}</p>
              <p className="w-[100px] shrink-0 text-right text-sm font-semibold text-black">
                {row.costPerTask}
              </p>
              <div className="flex w-[100px] shrink-0 items-start justify-center">
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase whitespace-nowrap ${PRODUCTIVITY[row.productivity]}`}
                >
                  {row.productivity}
                </span>
              </div>
              <div className="flex w-20 shrink-0 items-start justify-end">
                <Link
                  href="/employees"
                  className="whitespace-nowrap text-[13px] font-semibold text-[#1b5e20]"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex w-full flex-col gap-5 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0px_4px_6px_rgba(0,0,0,0.03)]">
        <h2 className="whitespace-nowrap text-lg font-bold text-black">
          Cost Alerts & Recommendations
        </h2>
        <div className="flex w-full flex-col gap-3">
          {data.alerts.map((alert) => {
            const tone = ALERT_TONE[alert.tone];
            return (
              <div
                key={alert.title}
                className={`flex w-full items-center gap-4 rounded-[10px] border border-solid p-4 ${tone.bg} ${tone.border}`}
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[20px] bg-white">
                  <span className="relative block size-5">
                    <Image src={alert.icon} alt="" fill className="object-contain" />
                  </span>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="text-[15px] font-bold text-[#1f2937]">{alert.title}</p>
                  <p className="text-[13px] text-[#4b5563]">{alert.body}</p>
                </div>
                <span className="relative block size-[18px] shrink-0">
                  <Image
                    src={`${ASSET}/chevron-right.svg`}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="flex w-full flex-col gap-5 rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-[0px_4px_6px_rgba(0,0,0,0.03)]">
        <h2 className="whitespace-nowrap text-lg font-bold text-black">
          Monthly Cost & Profit Records
        </h2>
        <div className="flex w-full flex-col">
          <div className="flex w-full rounded-lg bg-[#f5f7f5] px-4 py-3 text-[13px] font-semibold text-[#4b5563]">
            <p className="w-[140px] shrink-0">Month</p>
            <p className="w-[120px] shrink-0 text-right">Revenue</p>
            <p className="w-[120px] shrink-0 text-right">Cost</p>
            <p className="w-[120px] shrink-0 text-right">Gross Profit</p>
            <p className="w-[120px] shrink-0 text-right">Net Profit</p>
            <p className="w-20 shrink-0 text-right">Margin</p>
            <p className="w-[120px] shrink-0 text-center">Status</p>
            <p className="w-[120px] shrink-0 text-right">Report</p>
          </div>
          {data.months.map((row) => (
            <div
              key={row.month}
              className="flex w-full items-center border border-[#e5e7eb] p-4"
            >
              <p className="w-[140px] shrink-0 text-sm font-semibold text-black">{row.month}</p>
              <p className="w-[120px] shrink-0 text-right text-sm text-black">{row.revenue}</p>
              <p className="w-[120px] shrink-0 text-right text-sm text-[#795548]">{row.cost}</p>
              <p className="w-[120px] shrink-0 text-right text-sm font-semibold text-black">
                {row.grossProfit}
              </p>
              <p className="w-[120px] shrink-0 text-right text-sm font-semibold text-[#2e7d32]">
                {row.netProfit}
              </p>
              <p className="w-20 shrink-0 text-right text-sm text-black">{row.margin}</p>
              <div className="flex w-[120px] shrink-0 items-start justify-center">
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase whitespace-nowrap ${MONTH_STATUS[row.status]}`}
                >
                  {row.status}
                </span>
              </div>
              <div className="flex w-[120px] shrink-0 items-center justify-end gap-2">
                <span className="relative block size-4 shrink-0">
                  <Image
                    src={`${ASSET}/download.svg`}
                    alt=""
                    fill
                    className="object-contain"
                  />
                </span>
                <button
                  type="button"
                  className="text-[13px] font-semibold text-[#1b5e20]"
                >
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex w-full flex-wrap items-start gap-3 pb-[68px]">
        {FOOTER_ACTIONS.map((action) =>
          action.href.startsWith("/") ? (
            <Link
              key={action.label}
              href={action.href}
              className="rounded-lg border border-[#1b5e20] px-4 py-2.5 text-[13px] font-semibold text-[#1b5e20]"
            >
              {action.label}
            </Link>
          ) : (
            <button
              key={action.label}
              type="button"
              className="rounded-lg border border-[#1b5e20] px-4 py-2.5 text-[13px] font-semibold text-[#1b5e20]"
            >
              {action.label}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
