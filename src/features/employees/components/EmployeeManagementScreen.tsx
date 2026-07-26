"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const ASSET = "/figma-assets/employee-management";

export type EmployeeDashboardRow = {
  name: string;
  initials: string;
  mobile: string;
  role: string;
  district: string;
  assigned: number;
  completed: number;
  pending: number;
  status: "Active" | "Inactive";
  action: "Assign" | "View";
};

export type EmployeeDashboardData = {
  kpis: Array<{
    label: string;
    value: string;
    icon: string;
    iconBg: string;
  }>;
  tabs: string[];
  rows: EmployeeDashboardRow[];
};

const TABS = [
  "All Employees",
  "Field Executives",
  "Soil Testing Operators",
  "Operations Managers",
  "Finance Admins",
  "Data Admins",
  "Support Staff",
] as const;

type Props = { data: EmployeeDashboardData };

export function EmployeeManagementScreen({ data }: Props) {
  const [tab, setTab] = useState<string>("All Employees");
  const filtered = useMemo(() => {
    if (tab === "All Employees") return data.rows;
    if (tab === "Field Executives") {
      return data.rows.filter((r) => r.role === "Field Executive");
    }
    if (tab === "Soil Testing Operators") {
      return data.rows.filter((r) => r.role === "Soil Testing Operator");
    }
    if (tab === "Operations Managers") {
      return data.rows.filter((r) => r.role === "Operations Manager");
    }
    return data.rows;
  }, [data.rows, tab]);

  return (
    <div
      className="flex w-full flex-col gap-8 p-6 font-geist"
      data-node-id="1:1163"
      data-name="employee-management"
    >
      <div className="flex w-full flex-col gap-4">
        <div className="flex w-full items-center justify-end">
          <Link
            href="/employees/add"
            className="inline-flex items-center rounded-lg bg-[#1b5e20] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#164e1a]"
          >
            + Add Employee
          </Link>
        </div>
        <div className="flex w-full items-start gap-4">
          {data.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="flex min-w-0 flex-1 flex-col gap-3 rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-[0px_4px_6px_rgba(0,0,0,0.03)]"
            >
              <div
                className="flex size-8 items-center justify-center rounded-[20px]"
                style={{ backgroundColor: kpi.iconBg }}
              >
                <span className="relative block size-5">
                  <Image src={kpi.icon} alt="" fill className="object-contain" />
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[28px] font-bold text-[#0f172a]">{kpi.value}</p>
                <p className="text-[13px] font-medium text-[#64748b]">{kpi.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex w-full flex-col gap-6">
        <div className="flex gap-8 border-b border-[#e2e8f0]">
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

        <div className="flex w-full flex-col overflow-hidden rounded-xl border border-[#e2e8f0] bg-white">
          <div className="flex items-center justify-between bg-[#f8fafb] px-6 py-4 text-[11px] font-semibold uppercase text-[#64748b]">
            <p className="w-[160px] shrink-0">Employee</p>
            <p className="w-[140px] shrink-0">Mobile</p>
            <p className="w-[160px] shrink-0">Role</p>
            <p className="w-[120px] shrink-0">District</p>
            <p className="w-20 shrink-0 text-center">Assigned</p>
            <p className="w-20 shrink-0 text-center">Completed</p>
            <p className="w-20 shrink-0 text-center">Pending</p>
            <p className="w-[120px] shrink-0">Status</p>
            <p className="w-[120px] shrink-0 text-right">Action</p>
          </div>
          {filtered.map((row, index) => (
            <div
              key={`${row.name}-${row.mobile}`}
              className={`flex items-center justify-between border-b border-[#e2e8f0] px-6 py-3 ${
                index % 2 === 1 ? "bg-[#f9fafb]" : "bg-white"
              }`}
            >
              <div className="flex w-[160px] shrink-0 items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-[22px] bg-[#eef2ff] text-[13px] font-semibold text-[#6366f1]">
                  {row.initials}
                </span>
                <p className="text-sm font-semibold text-[#0f172a]">{row.name}</p>
              </div>
              <p className="w-[140px] shrink-0 text-sm text-[#64748b]">{row.mobile}</p>
              <p className="w-[160px] shrink-0 text-sm text-[#64748b]">{row.role}</p>
              <p className="w-[120px] shrink-0 text-sm text-[#64748b]">{row.district}</p>
              <p className="w-20 shrink-0 text-center text-sm text-[#0f172a]">{row.assigned}</p>
              <p className="w-20 shrink-0 text-center text-sm text-[#16a34a]">{row.completed}</p>
              <p className="w-20 shrink-0 text-center text-sm text-[#f59e0b]">{row.pending}</p>
              <div className="w-[120px] shrink-0">
                <span className="rounded-md bg-[#dcfce7] px-2 py-1 text-xs font-semibold text-[#16a34a]">
                  {row.status}
                </span>
              </div>
              <div className="flex w-[120px] shrink-0 justify-end">
                {row.action === "Assign" ? (
                  <Link
                    href="/soil/assign-employee"
                    className="rounded-md bg-[#16a34a] px-3 py-1.5 text-[13px] font-semibold text-white"
                  >
                    Assign
                  </Link>
                ) : (
                  <Link
                    href="/employees"
                    className="rounded-md border border-[#e2e8f0] px-3 py-1.5 text-[13px] font-semibold text-[#64748b]"
                  >
                    View
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const defaultEmployeeDashboard: EmployeeDashboardData = {
  kpis: [
    {
      label: "Total Employees",
      value: "42",
      icon: `${ASSET}/users.svg`,
      iconBg: "#eef2ff",
    },
    {
      label: "Field Executives",
      value: "18",
      icon: `${ASSET}/briefcase.svg`,
      iconBg: "#dcfce7",
    },
    {
      label: "Soil Testing Ops",
      value: "12",
      icon: `${ASSET}/flask-round.svg`,
      iconBg: "#eef2ff",
    },
    {
      label: "Active Today",
      value: "14",
      icon: `${ASSET}/check-circle.svg`,
      iconBg: "#dcfce7",
    },
    {
      label: "Pending Visits",
      value: "21",
      icon: `${ASSET}/clock.svg`,
      iconBg: "#fef3c7",
    },
    {
      label: "Completed Visits",
      value: "86",
      icon: `${ASSET}/check.svg`,
      iconBg: "#dcfce7",
    },
  ],
  tabs: [...TABS],
  rows: [
    {
      name: "Jay Mehta",
      initials: "JM",
      mobile: "+91 90000 11111",
      role: "Soil Testing Operator",
      district: "Anand",
      assigned: 6,
      completed: 4,
      pending: 2,
      status: "Active",
      action: "Assign",
    },
    {
      name: "Neha Patel",
      initials: "NP",
      mobile: "+91 90000 22222",
      role: "Field Executive",
      district: "Nadiad",
      assigned: 5,
      completed: 3,
      pending: 2,
      status: "Active",
      action: "View",
    },
    {
      name: "Rahul Shah",
      initials: "RS",
      mobile: "+91 90000 33333",
      role: "Field Executive",
      district: "Borsad",
      assigned: 4,
      completed: 2,
      pending: 2,
      status: "Active",
      action: "View",
    },
    {
      name: "Kiran Joshi",
      initials: "KJ",
      mobile: "+91 90000 44444",
      role: "Operations Manager",
      district: "Vadodara",
      assigned: 8,
      completed: 6,
      pending: 2,
      status: "Active",
      action: "View",
    },
    {
      name: "Amit Desai",
      initials: "AD",
      mobile: "+91 90000 55555",
      role: "Field Executive",
      district: "Anand",
      assigned: 3,
      completed: 1,
      pending: 2,
      status: "Active",
      action: "View",
    },
  ],
};
