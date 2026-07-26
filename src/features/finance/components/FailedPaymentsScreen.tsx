"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { WorkflowBackBar } from "@/components/workflow/WorkflowPrimitives";

const SHELL_ASSET = "/figma-assets/admin-overview-dashboard";

const ICON = {
  search: `${SHELL_ASSET}/search.svg`,
  download: `${SHELL_ASSET}/download.svg`,
};

type FailureReason = "UPI Timeout" | "Insufficient Funds" | "Bank Server Error" | "Card Expired";

type FailedPayment = {
  transactionId: string;
  name: string;
  phone: string;
  paymentType: "Land Leasing" | "Subscription" | "Soil Testing";
  amount: string;
  paymentDate: string;
  reason: FailureReason;
  retries: number;
};

const MOCK_PAYMENTS: FailedPayment[] = [
  {
    transactionId: "TXN-2024-8901",
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    paymentType: "Land Leasing",
    amount: "₹15,000",
    paymentDate: "Oct 24, 2024",
    reason: "UPI Timeout",
    retries: 2,
  },
  {
    transactionId: "TXN-2024-8894",
    name: "Amit Sharma",
    phone: "+91 99123 45678",
    paymentType: "Subscription",
    amount: "₹1,200",
    paymentDate: "Oct 24, 2024",
    reason: "Insufficient Funds",
    retries: 1,
  },
  {
    transactionId: "TXN-2024-8872",
    name: "Priya Patel",
    phone: "+91 98222 33344",
    paymentType: "Soil Testing",
    amount: "₹800",
    paymentDate: "Oct 23, 2024",
    reason: "Bank Server Error",
    retries: 0,
  },
  {
    transactionId: "TXN-2024-8851",
    name: "Sunita Verma",
    phone: "+91 95000 11122",
    paymentType: "Subscription",
    amount: "₹2,500",
    paymentDate: "Oct 22, 2024",
    reason: "Card Expired",
    retries: 3,
  },
  {
    transactionId: "TXN-2024-8819",
    name: "Vikram Singh",
    phone: "+91 91234 56789",
    paymentType: "Land Leasing",
    amount: "₹15,800",
    paymentDate: "Oct 21, 2024",
    reason: "UPI Timeout",
    retries: 1,
  },
  {
    transactionId: "TXN-2024-8798",
    name: "Vijay Yadav",
    phone: "+91 90000 88888",
    paymentType: "Soil Testing",
    amount: "₹4,500",
    paymentDate: "Oct 20, 2024",
    reason: "Bank Server Error",
    retries: 2,
  },
  {
    transactionId: "TXN-2024-8762",
    name: "Ananya Rao",
    phone: "+91 93333 44455",
    paymentType: "Subscription",
    amount: "₹6,000",
    paymentDate: "Oct 19, 2024",
    reason: "Insufficient Funds",
    retries: 1,
  },
];

const REASON_STYLE: Record<FailureReason, { badge: string; dot: string; text: string }> = {
  "UPI Timeout": { badge: "bg-[#fff3e0]", dot: "bg-[#ef6c00]", text: "text-[#ef6c00]" },
  "Bank Server Error": { badge: "bg-[#fff3e0]", dot: "bg-[#ef6c00]", text: "text-[#ef6c00]" },
  "Insufficient Funds": { badge: "bg-[#ffebee]", dot: "bg-[#d32f2f]", text: "text-[#d32f2f]" },
  "Card Expired": { badge: "bg-[#ffebee]", dot: "bg-[#d32f2f]", text: "text-[#d32f2f]" },
};

function StatCard({
  label,
  value,
  hint,
  tag,
  danger = false,
}: {
  label: string;
  value: string;
  hint: string;
  tag: string;
  danger?: boolean;
}) {
  return (
    <div
      className={`flex flex-1 flex-col gap-3 rounded-xl border bg-white p-5 ${
        danger ? "border-[1.5px] border-[#d32f2f]" : "border-line"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold uppercase text-[#4e5d4f]">{label}</p>
        <span
          className={`rounded-md px-2 py-1 text-[11px] font-bold ${
            danger ? "bg-[#ffebee] text-[#d32f2f]" : "bg-[#f4f6f4] text-[#4e5d4f]"
          }`}
        >
          {tag}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <p className={`text-[28px] font-bold ${danger ? "text-[#d32f2f]" : "text-[#1c2a1e]"}`}>{value}</p>
        <p className="text-xs text-[#8c9a8d]">{hint}</p>
      </div>
    </div>
  );
}

export function FailedPaymentsScreen() {
  const [query, setQuery] = useState("");

  const filteredPayments = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_PAYMENTS;
    return MOCK_PAYMENTS.filter(
      (payment) =>
        payment.name.toLowerCase().includes(q) ||
        payment.transactionId.toLowerCase().includes(q) ||
        payment.paymentType.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="flex w-full flex-col gap-6 p-8 font-geist" data-node-id="6:840">
      <WorkflowBackBar parentHref="/finance" parentLabel="Finance" />

      <div className="flex items-center justify-end gap-3">
        <div className="flex w-60 items-center gap-2 rounded-lg border border-line bg-white px-3 py-2">
          <span className="relative block size-4 shrink-0">
            <Image src={ICON.search} alt="" fill className="object-contain" />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search payments..."
            className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-[#8c9a8d]"
          />
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg bg-[#1b5e20] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1b5e20]/90"
        >
          <span className="relative block size-4">
            <Image src={ICON.download} alt="" fill className="object-contain" />
          </span>
          Export Report
        </button>
      </div>

      <div className="flex items-start gap-4">
        <StatCard label="Total Failed" value="12" hint="Unresolved failures this week" tag="Critical" danger />
        <StatCard label="Total Amount" value="₹45,800" hint="Total stuck volume" tag="YTD" />
        <StatCard label="Retry Pending" value="8" hint="Automated retries queued" tag="In Progress" />
        <StatCard label="Refund Required" value="4" hint="Requiring manual refund" tag="Awaiting Action" />
      </div>

      <div className="flex w-full flex-col overflow-hidden rounded-xl border border-line bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1040px] text-left text-sm">
            <thead className="bg-[#f4f6f4]">
              <tr className="border-b border-line text-xs font-bold text-[#4e5d4f]">
                <th className="px-5 py-3.5">Transaction ID</th>
                <th className="px-4 py-3.5">User Name &amp; Phone</th>
                <th className="px-4 py-3.5">Payment Type</th>
                <th className="px-4 py-3.5 text-right">Amount</th>
                <th className="px-4 py-3.5">Payment Date</th>
                <th className="px-4 py-3.5">Failure Reason</th>
                <th className="px-4 py-3.5 text-center">Retries</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => {
                const reasonStyle = REASON_STYLE[payment.reason];
                return (
                  <tr key={payment.transactionId} className="border-b border-line/70">
                    <td className="px-5 py-3.5 font-semibold text-[#1c2a1e]">{payment.transactionId}</td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#1c2a1e]">{payment.name}</p>
                      <p className="text-[11px] text-[#8c9a8d]">{payment.phone}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-md border border-line bg-[#f4f6f4] px-2 py-1 text-[11px] font-semibold text-[#4e5d4f]">
                        {payment.paymentType}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-bold text-[#1c2a1e]">{payment.amount}</td>
                    <td className="px-4 py-3.5 text-[#4e5d4f]">{payment.paymentDate}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ${reasonStyle.badge} ${reasonStyle.text}`}
                      >
                        <span className={`size-1.5 rounded-full ${reasonStyle.dot}`} />
                        {payment.reason}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-center font-medium text-[#4e5d4f]">{payment.retries}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between p-4">
          <p className="text-[13px] text-[#4e5d4f]">
            Showing <span className="font-semibold text-[#1c2a1e]">1-7</span> of{" "}
            <span className="font-semibold text-[#1c2a1e]">12</span> results
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-md border border-line bg-[#f4f6f4] px-3 py-1.5 text-xs font-semibold text-[#8c9a8d] opacity-50"
              disabled
            >
              Previous
            </button>
            <button type="button" className="rounded-md bg-[#1b5e20] px-2.5 py-1.5 text-xs font-semibold text-white">
              1
            </button>
            <button type="button" className="rounded-md border border-line bg-white px-2.5 py-1.5 text-xs font-semibold text-[#4e5d4f]">
              2
            </button>
            <button type="button" className="rounded-md border border-line bg-white px-3 py-1.5 text-xs font-semibold text-[#4e5d4f]">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
