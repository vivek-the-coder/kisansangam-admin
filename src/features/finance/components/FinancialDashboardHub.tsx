"use client";

import Link from "next/link";
import {
  HubMetricCard,
  HubSectionCard,
  StatusBadge,
  FigmaIcon,
  SHELL_ASSET,
} from "@/components/hub/HubPrimitives";
import type { PaymentRecord } from "@/server/repositories/mock/hub-mocks";

const ASSET = "/figma-assets/financial-dashboard";

const statusTone = {
  Paid: "success",
  Pending: "warn",
  Failed: "danger",
  Refunded: "info",
} as const;

type Props = {
  summary: {
    todayRevenue: string;
    monthRevenue: string;
    mrr: string;
    yearlyRevenue: string;
    pendingPayments: string;
    failedPayments: string;
    arpu: string;
  };
  payments: PaymentRecord[];
};

export function FinancialDashboardHub({ summary, payments }: Props) {
  return (
    <div className="flex w-full flex-col gap-8 p-8 font-geist" data-node-id="1:472">
      <div className="flex w-full gap-3">
        <HubMetricCard
          label="Today's Revenue"
          value={summary.todayRevenue}
          hint="+12.5%"
          iconSrc={`${ASSET}/trending-up.svg`}
        />
        <HubMetricCard
          label="This Month Revenue"
          value={summary.monthRevenue}
          hint="+8.2%"
          iconSrc={`${ASSET}/activity.svg`}
        />
        <HubMetricCard
          label="Monthly Recurring Revenue"
          value={summary.mrr}
          hint="+4.1%"
          iconSrc={`${ASSET}/activity.svg`}
        />
        <HubMetricCard
          label="Yearly Plan Revenue"
          value={summary.yearlyRevenue}
          hint="+15.0%"
          iconSrc={`${ASSET}/trending-up.svg`}
        />
      </div>

      <div className="flex w-full gap-3">
        <HubMetricCard
          label="Pending Payments"
          value={summary.pendingPayments}
          accent="#fbc02d"
          iconSrc={`${ASSET}/alert-circle.svg`}
        />
        <HubMetricCard
          label="Failed Payments"
          value={summary.failedPayments}
          accent="#d32f2f"
          iconSrc={`${ASSET}/alert-circle.svg`}
        />
        <HubMetricCard
          label="Average Revenue/User"
          value={summary.arpu}
          hint="+1.2%"
          iconSrc={`${ASSET}/trending-up.svg`}
        />
      </div>

      <div className="grid w-full grid-cols-3 gap-4">
        <HubSectionCard title="Revenue Trend">
          <div className="relative h-[180px] w-full">
            <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden>
              {[0, 40, 80, 120, 160].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="320"
                  y1={y}
                  y2={y}
                  stroke="#e0e5df"
                  strokeWidth="1"
                />
              ))}
              <polyline
                fill="none"
                stroke="#1b5e20"
                strokeWidth="3"
                points="0,130 64,110 128,95 192,70 256,50 320,28"
              />
            </svg>
            <div className="mt-1 flex justify-between text-[11px] text-ink-muted">
              {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </HubSectionCard>

        <HubSectionCard title="Revenue by Plan">
          <div className="flex h-[180px] items-end justify-around gap-6 px-4">
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 rounded-t bg-[#81c784]" style={{ height: 88 }} />
              <p className="text-[11px] text-ink-muted">Monthly</p>
              <p className="text-xs font-semibold text-ink">₹38,500</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 rounded-t bg-[#1b5e20]" style={{ height: 144 }} />
              <p className="text-[11px] text-ink-muted">Yearly</p>
              <p className="text-xs font-semibold text-ink">₹84,000</p>
            </div>
          </div>
        </HubSectionCard>

        <HubSectionCard title="Payment Status">
          <div className="flex h-[180px] items-center justify-center gap-6">
            <div
              className="relative size-28 rounded-full"
              style={{
                background:
                  "conic-gradient(#2e7d32 0 72%, #fbc02d 72% 88%, #d32f2f 88% 100%)",
              }}
            >
              <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-white text-center">
                <p className="text-sm font-bold text-ink">100%</p>
                <p className="text-[10px] text-ink-muted">Tracked</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-xs font-medium text-ink">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#2e7d32]" /> Paid
              </span>
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#fbc02d]" /> Pending
              </span>
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#d32f2f]" /> Failed
              </span>
            </div>
          </div>
        </HubSectionCard>
      </div>

      <HubSectionCard title="Recent Payment Records">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase text-ink-muted">
                {[
                  "Invoice ID",
                  "User",
                  "Plan",
                  "Amount",
                  "Method",
                  "Date",
                  "Status",
                  "Action",
                ].map((h) => (
                  <th key={h} className="px-3 py-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {payments.map((row) => (
                <tr key={row.invoiceId} className="border-b border-line/70">
                  <td className="px-3 py-3 font-semibold text-ink">{row.invoiceId}</td>
                  <td className="px-3 py-3 text-ink">
                    <div className="flex items-center gap-2">
                      {row.avatarSrc ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={row.avatarSrc}
                          alt=""
                          width={28}
                          height={28}
                          className="size-7 rounded-full object-cover"
                        />
                      ) : null}
                      <span>{row.userName}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-ink-muted">{row.plan}</td>
                  <td className="px-3 py-3 font-semibold text-ink">{row.amount}</td>
                  <td className="px-3 py-3 text-ink-muted">{row.method}</td>
                  <td className="px-3 py-3 text-ink-muted">{row.date}</td>
                  <td className="px-3 py-3">
                    <StatusBadge label={row.status} tone={statusTone[row.status]} />
                  </td>
                  <td className="px-3 py-3 font-semibold text-brand-primary">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </HubSectionCard>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Export Revenue Report", icon: `${ASSET}/file-text.svg`, href: "/finance" },
          { label: "Download Invoices", icon: `${ASSET}/download.svg`, href: "/finance" },
          {
            label: "View Failed Payments",
            icon: `${ASSET}/alert-circle.svg`,
            href: "/finance/failed-payments",
          },
        ].map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 text-left shadow-soft"
          >
            <FigmaIcon src={action.icon} size={18} />
            <span className="text-sm font-semibold text-brand-primary">{action.label}</span>
            <span className="ml-auto">
              <FigmaIcon src={`${ASSET}/chevron-right.svg`} size={16} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export { SHELL_ASSET };
