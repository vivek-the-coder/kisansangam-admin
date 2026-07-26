"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const ASSET = "/figma-assets/user-verification-management";
const FINANCE_AVATAR = "/figma-assets/financial-dashboard/avatars";

export type UserRow = {
  name: string;
  mobile: string;
  district: string;
  subscription: "Premium" | "Free";
  profile: "Complete" | "Incomplete" | "N/A";
  joined: string;
  action: "View" | "Verify" | "Review" | "Recheck";
  avatarSrc?: string;
};

export type UserVerificationData = {
  kpis: Array<{
    label: string;
    value: string;
    trend: string;
    trendTone: "up" | "down";
    icon: string;
    iconBg: string;
  }>;
  rows: UserRow[];
  selected: {
    name: string;
    role: string;
    contact: string;
    district: string;
    verification: string;
    subscription: string;
    landSize: string;
    soilType: string;
    cropPlan: string;
    avatarSrc?: string;
  };
};

const TABS = ["All Users", "Free Plan User", "Premium Users", "Deleted user"] as const;

type Props = { data: UserVerificationData };

export function UserVerificationManagementScreen({ data }: Props) {
  const [tab, setTab] = useState<string>("All Users");
  const filtered = useMemo(() => {
    if (tab === "Free Plan User") return data.rows.filter((r) => r.subscription === "Free");
    if (tab === "Premium Users") return data.rows.filter((r) => r.subscription === "Premium");
    if (tab === "Deleted user") return [];
    return data.rows;
  }, [data.rows, tab]);

  return (
    <div
      className="flex w-full items-stretch font-geist"
      data-node-id="1:1467"
      data-name="user-verification-management"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-6 p-8">
        <div className="flex w-full items-start gap-4">
          {data.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="flex w-[158px] shrink-0 flex-col gap-3 rounded-lg border border-[#e5ebf0] bg-white p-5 shadow-[0px_1px_1px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-semibold uppercase text-[#64748b]">{kpi.label}</p>
                <span
                  className="flex size-6 items-center justify-center rounded-[10px]"
                  style={{ backgroundColor: kpi.iconBg }}
                >
                  <span className="relative block size-4">
                    <Image src={kpi.icon} alt="" fill className="object-contain" />
                  </span>
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-2xl font-bold text-[#1e293b]">{kpi.value}</p>
                <div className="flex items-center gap-1">
                  <p
                    className={`text-xs font-semibold ${
                      kpi.trendTone === "up" ? "text-[#10b981]" : "text-[#ef4444]"
                    }`}
                  >
                    {kpi.trend}
                  </p>
                  <p className="truncate text-xs text-[#94a3b8]">vs last month</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-6 border-b border-[#e2e8f0]">
          {TABS.map((label) => {
            const active = tab === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setTab(label)}
                className={`pb-3 text-sm whitespace-nowrap ${
                  active
                    ? "border-b-2 border-[#16a34a] font-semibold text-[#16a34a]"
                    : "font-medium text-[#64748b]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white">
          <div className="flex bg-[#f8fafb] px-4 py-3 text-[11px] font-semibold uppercase text-[#64748b]">
            <p className="w-[180px]">User</p>
            <p className="w-[140px]">Mobile</p>
            <p className="w-[120px]">District</p>
            <p className="w-[120px]">Subscription</p>
            <p className="w-[120px]">Profile</p>
            <p className="w-[120px]">Joined</p>
            <p className="ml-auto w-[80px] text-right">Action</p>
          </div>
          {filtered.map((row) => (
            <div
              key={row.mobile}
              className="flex items-center border-b border-[#e2e8f0] px-4 py-3"
            >
              <div className="flex w-[180px] items-center gap-2">
                {row.avatarSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={row.avatarSrc}
                    alt=""
                    className="size-8 rounded-full object-cover"
                    width={32}
                    height={32}
                  />
                ) : (
                  <span className="size-8 rounded-full bg-[#e2e8f0]" />
                )}
                <p className="text-sm font-semibold text-[#0f172a]">{row.name}</p>
              </div>
              <p className="w-[140px] text-sm text-[#64748b]">{row.mobile}</p>
              <p className="w-[120px] text-sm text-[#64748b]">{row.district}</p>
              <div className="w-[120px]">
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                    row.subscription === "Premium"
                      ? "bg-[#fff7ed] text-[#ea580c]"
                      : "bg-[#e0f2fe] text-[#0284c7]"
                  }`}
                >
                  {row.subscription}
                </span>
              </div>
              <p
                className={`w-[120px] text-sm font-medium ${
                  row.profile === "Complete"
                    ? "text-[#16a34a]"
                    : row.profile === "Incomplete"
                      ? "text-[#64748b]"
                      : "text-[#94a3b8]"
                }`}
              >
                {row.profile}
              </p>
              <p className="w-[120px] text-sm text-[#64748b]">{row.joined}</p>
              <div className="ml-auto w-[80px] text-right">
                <Link
                  href="/users/profile/demo"
                  className="text-[13px] font-semibold text-[#16a34a]"
                >
                  {row.action}
                </Link>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between px-4 py-3 text-sm text-[#64748b]">
            <p>Showing 1-5 of 14,630 users</p>
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded bg-[#16a34a] text-white">
                1
              </span>
              <span className="flex size-8 items-center justify-center rounded border border-[#e2e8f0]">
                2
              </span>
              <span className="flex size-8 items-center justify-center rounded border border-[#e2e8f0]">
                3
              </span>
            </div>
          </div>
        </div>
      </div>

      <aside className="flex w-[320px] shrink-0 flex-col gap-5 border-l border-[#e2e8f0] bg-white p-6">
        <div className="flex flex-col items-center gap-3">
          {data.selected.avatarSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={data.selected.avatarSrc}
              alt=""
              className="size-20 rounded-full object-cover"
              width={80}
              height={80}
            />
          ) : (
            <span className="size-20 rounded-full bg-[#e2e8f0]" />
          )}
          <p className="text-lg font-bold text-[#0f172a]">{data.selected.name}</p>
          <span className="rounded bg-[#f1f5f9] px-2 py-0.5 text-xs font-medium text-[#64748b]">
            {data.selected.role}
          </span>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <p>
            <span className="text-[#94a3b8]">Contact: </span>
            {data.selected.contact}
          </p>
          <p>
            <span className="text-[#94a3b8]">District: </span>
            {data.selected.district}
          </p>
          <p className="flex items-center gap-2">
            <span className="text-[#94a3b8]">Verification:</span>
            <span className="rounded bg-[#dcfce7] px-2 py-0.5 text-xs font-semibold text-[#16a34a]">
              {data.selected.verification}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <span className="text-[#94a3b8]">Subscription:</span>
            <span className="rounded bg-[#fff7ed] px-2 py-0.5 text-xs font-semibold text-[#ea580c]">
              {data.selected.subscription}
            </span>
          </p>
        </div>
        <div className="rounded-lg bg-[#f8fafc] p-3 text-sm">
          <p className="mb-2 font-semibold text-[#0f172a]">Farm Profile Summary</p>
          <p className="text-[#64748b]">Land Size: {data.selected.landSize}</p>
          <p className="text-[#64748b]">Soil Type: {data.selected.soilType}</p>
          <p className="text-[#64748b]">Crop Plan: {data.selected.cropPlan}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <p className="font-semibold text-[#0f172a]">Linked Reports</p>
          {["Soil Report - Jan 2026", "Profit Projection Report", "AI Recommendation History"].map(
            (label) => (
              <button
                key={label}
                type="button"
                className="text-left font-medium text-[#2563eb]"
              >
                {label}
              </button>
            ),
          )}
        </div>
        <div className="mt-auto flex flex-col gap-2">
          <Link
            href="/users/profile/demo"
            className="rounded-lg bg-[#16a34a] py-2.5 text-center text-sm font-semibold text-white"
          >
            View Full Profile
          </Link>
          <Link
            href="/users/pending-documents"
            className="rounded-lg border border-[#2563eb] py-2.5 text-center text-sm font-semibold text-[#2563eb]"
          >
            Verify Documents
          </Link>
          <Link
            href="/users/block-confirmation"
            className="rounded-lg border border-[#ef4444] py-2.5 text-center text-sm font-semibold text-[#ef4444]"
          >
            Block User
          </Link>
        </div>
      </aside>
    </div>
  );
}

export const defaultUserVerificationData: UserVerificationData = {
  kpis: [
    {
      label: "Total Farmers",
      value: "12,450",
      trend: "+12%",
      trendTone: "up",
      icon: `${ASSET}/users.svg`,
      iconBg: "rgba(16,185,129,0.1)",
    },
    {
      label: "Land Owners",
      value: "2,180",
      trend: "+5.2%",
      trendTone: "up",
      icon: `${ASSET}/map.svg`,
      iconBg: "rgba(59,130,246,0.1)",
    },
    {
      label: "Verified Users",
      value: "10,840",
      trend: "+8.4%",
      trendTone: "up",
      icon: `${ASSET}/shield-check.svg`,
      iconBg: "rgba(16,185,129,0.1)",
    },
    {
      label: "Pending",
      value: "52",
      trend: "-2.1%",
      trendTone: "down",
      icon: `${ASSET}/clock.svg`,
      iconBg: "rgba(245,158,11,0.1)",
    },
    {
      label: "Rejected",
      value: "18",
      trend: "+1.2%",
      trendTone: "up",
      icon: `${ASSET}/x-circle.svg`,
      iconBg: "rgba(239,68,68,0.1)",
    },
  ],
  rows: [
    {
      name: "Vivek Patel",
      mobile: "+91 98765 43210",
      district: "Anand",
      subscription: "Premium",
      profile: "Complete",
      joined: "12 Jan 2026",
      action: "View",
      avatarSrc: `${FINANCE_AVATAR}/avatar-1.png`,
    },
    {
      name: "Ramesh Patel",
      mobile: "+91 98250 11122",
      district: "Nadiad",
      subscription: "Free",
      profile: "N/A",
      joined: "11 Jan 2026",
      action: "Verify",
      avatarSrc: `${FINANCE_AVATAR}/avatar-2.png`,
    },
    {
      name: "Ravi Desai",
      mobile: "+91 99099 88877",
      district: "Borsad",
      subscription: "Premium",
      profile: "Complete",
      joined: "10 Jan 2026",
      action: "Review",
      avatarSrc: `${FINANCE_AVATAR}/avatar-3.png`,
    },
    {
      name: "Amit Parmar",
      mobile: "+91 97277 66554",
      district: "Anand",
      subscription: "Free",
      profile: "Incomplete",
      joined: "09 Jan 2026",
      action: "Recheck",
      avatarSrc: `${FINANCE_AVATAR}/avatar-4.png`,
    },
    {
      name: "Priya Shah",
      mobile: "+91 96876 54321",
      district: "Vadodara",
      subscription: "Free",
      profile: "N/A",
      joined: "08 Jan 2026",
      action: "View",
      avatarSrc: `${FINANCE_AVATAR}/avatar-5.png`,
    },
  ],
  selected: {
    name: "Vivek Patel",
    role: "Farmer",
    contact: "+91 98765 43210",
    district: "Anand, Gujarat",
    verification: "Verified",
    subscription: "Premium",
    landSize: "2.5 Acres",
    soilType: "Black Soil",
    cropPlan: "Tomato",
    avatarSrc: `${FINANCE_AVATAR}/avatar-1.png`,
  },
};
