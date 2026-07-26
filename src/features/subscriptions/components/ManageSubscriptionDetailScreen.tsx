"use client";

import Image from "next/image";
import Link from "next/link";
import { WorkflowBackBar } from "@/components/workflow/WorkflowPrimitives";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const ASSET = "/figma-assets/manage-subscription-detail";

const ICON = {
  download: `${ASSET}/download.svg`,
  checkCircle: `${ASSET}/check-circle.svg`,
};

type ParamRow = { label: string; value: string };

type PlanFeature = string;

type PlanOption = {
  name: string;
  price: string;
  period: string;
  features: PlanFeature[];
  active: boolean;
};

type PaymentRow = {
  date: string;
  amount: string;
  status: "Paid" | "Failed";
  invoice: string;
};

type TimelineEntry = { title: string; date: string };

export type ManageSubscriptionDetailData = {
  farmer: {
    name: string;
    statusTag: string;
    farmerId: string;
    photoSrc: string;
    phone: string;
    role: string;
    district: string;
    memberSince: string;
  };
  subscription: ParamRow[];
  autoRenewal: boolean;
  invoiceId: string;
  plans: PlanOption[];
  usage: Array<{ label: string; used: number; total: number | null; displayValue: string }>;
  payments: PaymentRow[];
  timeline: TimelineEntry[];
};

function ParameterRow({ label, value }: ParamRow) {
  return (
    <div className="flex w-full items-center justify-between border-b border-[#e2e8e2] py-3 text-[14px] last:border-b-0">
      <p className="text-[#526056]">{label}</p>
      <p className="font-semibold text-[#1c241e]">{value}</p>
    </div>
  );
}

function PlanCard({ plan }: { plan: PlanOption }) {
  return (
    <div
      className={`flex h-[226px] flex-1 flex-col gap-4 rounded-xl border bg-white p-4 ${
        plan.active ? "self-stretch border-2 border-[#2e7d32]" : "border-[#e2e8e2]"
      }`}
    >
      <div className="flex w-full flex-col gap-1">
        <div className="flex w-full items-center justify-between">
          <p className="text-sm font-bold text-[#1c241e]">{plan.name}</p>
          {plan.active ? (
            <span className="rounded bg-[#e8f5e9] px-2 py-0.5 text-[10px] font-bold text-[#2e7d32]">
              ACTIVE
            </span>
          ) : null}
        </div>
        <div className="flex items-baseline gap-0.5 whitespace-nowrap">
          <p className="text-lg font-bold text-[#1c241e]">{plan.price}</p>
          <p className="text-xs text-[#526056]">{plan.period}</p>
        </div>
      </div>
      <div className="flex w-full flex-col gap-1.5">
        {plan.features.map((feature) => (
          <div key={feature} className="flex w-full items-center gap-1.5">
            <span className="relative block size-3 shrink-0">
              <Image src={ICON.checkCircle} alt="" fill className="object-contain" />
            </span>
            <p className="flex-1 text-xs text-[#526056]">{feature}</p>
          </div>
        ))}
      </div>
      {plan.active ? (
        <div className="flex flex-1 flex-col items-start justify-end">
          <div className="flex w-full items-center justify-center rounded-md bg-[#e8f5e9] py-2">
            <p className="text-[13px] font-semibold text-[#2e7d32]">Current Plan</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function UsageProgress({
  label,
  displayValue,
  used,
  total,
}: {
  label: string;
  displayValue: string;
  used: number;
  total: number | null;
}) {
  const pct = total ? Math.min(100, Math.round((used / total) * 100)) : 65;
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex w-full items-start justify-between text-[13px] whitespace-nowrap">
        <p className="font-medium text-[#1c241e]">{label}</p>
        <p className="font-semibold text-[#526056]">{displayValue}</p>
      </div>
      <div className="flex h-2 w-full overflow-hidden rounded-full bg-[#f3f5f3]">
        <div className="h-full rounded-full bg-[#2e7d32]" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function ManageSubscriptionDetailScreen({ data }: { data: ManageSubscriptionDetailData }) {
  return (
    <div className="flex w-full flex-col gap-6 p-8 font-geist" data-node-id="7:4">
      <WorkflowBackBar parentHref="/subscriptions" parentLabel="Subscriptions" />

      <section className="flex w-full flex-wrap items-center justify-between gap-6 rounded-2xl border border-[#e2e8e2] bg-white p-5">
        <div className="flex items-center gap-4">
          <span className="relative block size-16 shrink-0 overflow-hidden rounded-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={data.farmer.photoSrc}
              alt={data.farmer.name}
              className="size-16 rounded-full object-cover"
            />
          </span>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <p className="text-xl font-bold text-[#1c241e]">{data.farmer.name}</p>
              <StatusBadge label={data.farmer.statusTag} tone="success" />
            </div>
            <p className="text-sm text-[#526056]">ID: {data.farmer.farmerId}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center">
          {[
            { label: "Phone Number", value: data.farmer.phone },
            { label: "User Role", value: data.farmer.role },
            { label: "District", value: data.farmer.district },
            { label: "Member Since", value: data.farmer.memberSince },
          ].map((item, idx) => (
            <div key={item.label} className="flex items-center">
              {idx !== 0 ? <span className="mx-4 h-10 w-px bg-[#e2e8e2]" /> : null}
              <div className="flex flex-col gap-0.5 whitespace-nowrap">
                <p className="text-[11px] font-semibold uppercase text-[#889a8e]">{item.label}</p>
                <p className="text-sm font-medium text-[#1c241e]">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-start">
        <div className="flex flex-1 flex-col gap-6">
          <section className="flex w-full flex-col gap-4 rounded-2xl border border-[#e2e8e2] bg-white p-6">
            <p className="w-full text-base font-bold text-[#1c241e]">Current Subscription</p>
            <div className="flex w-full flex-col">
              {data.subscription.map((row) => (
                <ParameterRow key={row.label} {...row} />
              ))}
              <div className="flex w-full items-center justify-between border-b border-[#e2e8e2] py-3 text-[14px]">
                <p className="text-[#526056]">Auto-Renewal</p>
                <span
                  className={`flex h-5 w-10 items-center rounded-full p-0.5 transition-colors ${
                    data.autoRenewal ? "justify-end bg-[#2e7d32]" : "justify-start bg-[#e2e8e2]"
                  }`}
                >
                  <span className="size-4 rounded-full bg-white shadow" />
                </span>
              </div>
              <div className="flex w-full items-center justify-between py-3 text-[14px]">
                <p className="text-[#526056]">Invoice ID</p>
                <a
                  href="#"
                  className="flex items-center gap-1 text-[14px] font-semibold text-[#2e7d32] underline"
                >
                  {data.invoiceId}
                  <span className="relative block size-3.5">
                    <Image src={ICON.download} alt="" fill className="object-contain" />
                  </span>
                </a>
              </div>
            </div>
          </section>

          <section className="flex h-auto w-full flex-col gap-4 rounded-2xl border border-[#e2e8e2] bg-white p-6">
            <p className="w-full text-base font-bold text-[#1c241e]">Upgrade / Change Plan Options</p>
            <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row">
              {data.plans.map((plan) => (
                <PlanCard key={plan.name} plan={plan} />
              ))}
            </div>
          </section>
        </div>

        <div className="flex w-full flex-col gap-6 lg:w-[420px] lg:shrink-0">
          <section className="flex w-full flex-col gap-4 rounded-2xl border border-[#e2e8e2] bg-white p-6">
            <p className="w-full text-base font-bold text-[#1c241e]">Usage Summary</p>
            <div className="flex w-full flex-col gap-4">
              {data.usage.map((item) => (
                <UsageProgress key={item.label} {...item} />
              ))}
            </div>
          </section>

          <section className="flex w-full flex-col gap-4 rounded-2xl border border-[#e2e8e2] bg-white p-6">
            <p className="w-full text-base font-bold text-[#1c241e]">Payment History</p>
            <div className="flex w-full flex-col">
              <div className="flex w-full rounded-md bg-[#f3f5f3] p-2 text-[11px] font-semibold text-[#526056]">
                <p className="w-[100px]">Date</p>
                <p className="w-20">Amount</p>
                <p className="w-20">Status</p>
                <p className="flex-1 text-right">Invoice</p>
              </div>
              {data.payments.map((row) => (
                <div
                  key={row.invoice}
                  className="flex w-full items-center border-b border-[#e2e8e2] px-2 py-3 last:border-b-0"
                >
                  <p className="w-[100px] text-[13px] text-[#526056]">{row.date}</p>
                  <p className="w-20 text-[13px] font-semibold text-[#1c241e]">{row.amount}</p>
                  <div className="flex w-20 items-start">
                    <StatusBadge label={row.status} tone={row.status === "Paid" ? "success" : "danger"} />
                  </div>
                  <div className="flex flex-1 items-center justify-end gap-1">
                    <p className="text-[13px] font-medium text-[#2e7d32]">{row.invoice}</p>
                    <span className="relative block size-3">
                      <Image src={ICON.download} alt="" fill className="object-contain" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/finance"
              className="flex w-full items-center justify-center pt-1 text-[13px] font-semibold text-[#2e7d32] underline"
            >
              View All Payments
            </Link>
          </section>

          <section className="flex w-full flex-col gap-4 rounded-2xl border border-[#e2e8e2] bg-white p-6">
            <p className="w-full text-base font-bold text-[#1c241e]">Subscription Timeline</p>
            <ol className="flex w-full flex-col pt-2">
              {data.timeline.map((item, index) => (
                <li key={item.title} className="relative flex gap-4 pb-5 last:pb-0">
                  {index !== data.timeline.length - 1 ? (
                    <span className="absolute left-[7px] top-3 h-full w-px bg-[#e2e8e2]" />
                  ) : null}
                  <span
                    className={`relative z-10 mt-1 size-[15px] shrink-0 rounded-full border-2 ${
                      index === data.timeline.length - 1
                        ? "border-[#e2e8e2] bg-white"
                        : "border-[#2e7d32] bg-[#2e7d32]"
                    }`}
                  />
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-semibold text-[#1c241e]">{item.title}</p>
                    <p className="text-xs text-[#889a8e]">{item.date}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}

export const defaultManageSubscriptionDetailData: ManageSubscriptionDetailData = {
  farmer: {
    name: "Vivek Patel",
    statusTag: "Active",
    farmerId: "KISAN-98421",
    photoSrc: `${ASSET}/avatar.png`,
    phone: "+91 98765 43210",
    role: "Farmer",
    district: "Anand, Gujarat",
    memberSince: "Jan 2023",
  },
  subscription: [
    { label: "Plan Name", value: "Premium Yearly" },
    { label: "Status", value: "Active" },
    { label: "Amount", value: "₹999 / year" },
    { label: "Start Date", value: "12 Jan 2026" },
    { label: "Renewal Date", value: "12 Jan 2027" },
    { label: "Payment Method", value: "UPI (Google Pay)" },
  ],
  autoRenewal: true,
  invoiceId: "INV-00124",
  plans: [
    {
      name: "Free Plan",
      price: "₹0",
      period: "/lifetime",
      features: ["Basic Weather", "1 Soil Test/yr", "Community Forum"],
      active: false,
    },
    {
      name: "Premium Monthly",
      price: "₹99",
      period: "/month",
      features: ["Advanced Weather", "1 Soil Test/mo", "AI Doctor Access", "Priority Helpline"],
      active: false,
    },
    {
      name: "Premium Yearly",
      price: "₹999",
      period: "/year",
      features: ["Everything in Monthly", "Unlimited AI Doc", "12 Soil Tests/yr", "Free Land Listings"],
      active: true,
    },
  ],
  usage: [
    { label: "Soil Tests Used", used: 8, total: 12, displayValue: "8 / 12" },
    { label: "AI Recommendations", used: 15, total: null, displayValue: "15 / Unlimited" },
    { label: "Reports Generated", used: 6, total: 6, displayValue: "6 / 6" },
    { label: "Land Listings", used: 2, total: 5, displayValue: "2 / 5" },
  ],
  payments: [
    { date: "12 Jan 2026", amount: "₹999.00", status: "Paid", invoice: "INV-00124" },
    { date: "12 Jan 2025", amount: "₹999.00", status: "Paid", invoice: "INV-00085" },
    { date: "12 Dec 2024", amount: "₹99.00", status: "Failed", invoice: "INV-00062" },
    { date: "12 Dec 2024", amount: "₹99.00", status: "Paid", invoice: "INV-00059" },
    { date: "12 Nov 2024", amount: "₹99.00", status: "Paid", invoice: "INV-00041" },
  ],
  timeline: [
    { title: "Account Created", date: "Jan 2023" },
    { title: "Free Plan Started", date: "Jan 2023" },
    { title: "Upgraded to Premium Monthly", date: "Mar 2023" },
    { title: "Switched to Premium Yearly", date: "Jan 2024" },
    { title: "Last Renewal Successful", date: "Jan 2026" },
    { title: "Next Renewal Scheduled", date: "Jan 2027" },
  ],
};
