"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { WorkflowBackBar } from "@/components/workflow/WorkflowPrimitives";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const SHELL_ASSET = "/figma-assets/admin-overview-dashboard";
const ASSET = "/figma-assets/pending-soil-test-assignments";

const ICON = {
  userPlus: `${SHELL_ASSET}/user-plus.svg`,
  testTube: `${SHELL_ASSET}/test-tube.svg`,
  alertTriangle: `${ASSET}/alert-triangle.svg`,
  clock: "/figma-assets/user-verification-management/clock.svg",
  map: `${SHELL_ASSET}/map.svg`,
  search: `${SHELL_ASSET}/search.svg`,
  mapPin: `${SHELL_ASSET}/map-pin.svg`,
  chevronLeft: `${ASSET}/chevron-left.svg`,
  chevronRight: `${SHELL_ASSET}/chevron-right.svg`,
};

type Priority = "High" | "Medium" | "Low";

type PendingSoilTest = {
  farmer: string;
  phone: string;
  location: string;
  farmSize: string;
  requestDate: string;
  priority: Priority;
  soilTestId: string;
};

const MOCK_TESTS: PendingSoilTest[] = [
  {
    farmer: "Rameshbhai Patel",
    phone: "+91 98250 12345",
    location: "Anand",
    farmSize: "12.0 Acres",
    requestDate: "Nov 01, 2023",
    priority: "High",
    soilTestId: "ST-2023-8941",
  },
  {
    farmer: "Savitaben Vasava",
    phone: "+91 94260 54321",
    location: "Mehsana",
    farmSize: "8.5 Acres",
    requestDate: "Nov 02, 2023",
    priority: "Medium",
    soilTestId: "ST-2023-8942",
  },
  {
    farmer: "Rajeshbhai Shah",
    phone: "+91 99090 98765",
    location: "Kheda",
    farmSize: "15.0 Acres",
    requestDate: "Nov 03, 2023",
    priority: "High",
    soilTestId: "ST-2023-8943",
  },
  {
    farmer: "Mansukhbhai Moradiya",
    phone: "+91 97230 45678",
    location: "Rajkot",
    farmSize: "25.0 Acres",
    requestDate: "Nov 04, 2023",
    priority: "Low",
    soilTestId: "ST-2023-8944",
  },
  {
    farmer: "Dhirubhai Patel",
    phone: "+91 98980 11223",
    location: "Junagadh",
    farmSize: "18.0 Acres",
    requestDate: "Nov 04, 2023",
    priority: "High",
    soilTestId: "ST-2023-8945",
  },
  {
    farmer: "Hansaben Parmar",
    phone: "+91 94270 33445",
    location: "Vadodara",
    farmSize: "6.0 Acres",
    requestDate: "Nov 05, 2023",
    priority: "Medium",
    soilTestId: "ST-2023-8946",
  },
  {
    farmer: "Kiritbhai Solanki",
    phone: "+91 99040 55667",
    location: "Jamnagar",
    farmSize: "10.5 Acres",
    requestDate: "Nov 05, 2023",
    priority: "Low",
    soilTestId: "ST-2023-8947",
  },
];

const PRIORITY_TONE: Record<Priority, "danger" | "warn" | "success"> = {
  High: "danger",
  Medium: "warn",
  Low: "success",
};

function StatCard({
  label,
  value,
  hint,
  iconSrc,
  highlight = false,
}: {
  label: string;
  value: string;
  hint: string;
  iconSrc: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-1 flex-col gap-3 rounded-xl border bg-white p-6 ${
        highlight ? "border-2 border-[#c62828]" : "border-line"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-semibold uppercase text-[#556055]">{label}</p>
        <div
          className={`flex size-9 items-center justify-center rounded-lg ${
            highlight ? "bg-[rgba(198,40,40,0.07)]" : "bg-[rgba(46,125,50,0.07)]"
          }`}
        >
          <span className="relative block size-5">
            <Image src={iconSrc} alt="" fill className="object-contain" />
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-[32px] font-bold text-[#1b221b]">{value}</p>
        <p className="text-xs text-[#8e998e]">{hint}</p>
      </div>
    </div>
  );
}

export function PendingSoilAssignmentsScreen() {
  const [query, setQuery] = useState("");

  const filteredTests = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_TESTS;
    return MOCK_TESTS.filter(
      (test) =>
        test.farmer.toLowerCase().includes(q) ||
        test.location.toLowerCase().includes(q) ||
        test.soilTestId.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="flex w-full flex-col gap-6 p-8 font-geist" data-node-id="6:6">
      <WorkflowBackBar parentHref="/soil" parentLabel="Soil Operations" />

      <div className="flex items-center justify-end">
        <Link
          href="/soil/assign-employee"
          className="flex items-center gap-2 rounded-lg bg-[#2e7d32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2e7d32]/90"
        >
          <span className="relative block size-4">
            <Image src={ICON.userPlus} alt="" fill className="object-contain" />
          </span>
          Assign Employee
        </Link>
      </div>

      <div className="flex items-start gap-4">
        <StatCard label="Total Pending" value="38" hint="Requests in queue" iconSrc={ICON.testTube} />
        <StatCard
          label="High Priority"
          value="12"
          hint="Needs instant focus"
          iconSrc={ICON.alertTriangle}
          highlight
        />
        <StatCard label="Awaiting >3 Days" value="8" hint="Past SLA limit" iconSrc={ICON.clock} />
        <StatCard label="Unassigned Regions" value="3" hint="No regional agents" iconSrc={ICON.map} />
      </div>

      <div className="flex w-full flex-col overflow-hidden rounded-xl border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div className="flex items-center gap-3">
            <p className="text-base font-semibold text-[#1b221b]">Pending Queue</p>
            <span className="rounded-xl bg-[#e8f5e9] px-2 py-0.5 text-xs font-semibold text-[#2e7d32]">
              38 Soil Tests Pending
            </span>
          </div>
          <div className="flex w-60 items-center gap-2 rounded-md border border-line px-3 py-2">
            <span className="relative block size-3.5 shrink-0">
              <Image src={ICON.search} alt="" fill className="object-contain" />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name..."
              className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-[#8e998e]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-left text-sm">
            <thead className="bg-[#f9faf9]">
              <tr className="border-b border-line text-xs font-semibold uppercase text-[#556055]">
                <th className="px-6 py-3">Farmer Name &amp; Phone</th>
                <th className="px-4 py-3">Farm Location</th>
                <th className="px-4 py-3">Farm Size</th>
                <th className="px-4 py-3">Request Date</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Soil Test ID</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTests.map((test, idx) => (
                <tr
                  key={test.soilTestId}
                  className={`border-b border-line/70 ${idx % 2 === 0 ? "bg-[#fffdf6]" : "bg-white"}`}
                >
                  <td className="px-6 py-4">
                    <p className="font-semibold text-[#1b221b]">{test.farmer}</p>
                    <p className="text-xs text-[#8e998e]">{test.phone}</p>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className="relative block size-3.5 shrink-0">
                        <Image src={ICON.mapPin} alt="" fill className="object-contain" />
                      </span>
                      <span className="text-[#1b221b]">{test.location}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-medium text-[#1b221b]">{test.farmSize}</td>
                  <td className="px-4 py-4 text-[#556055]">{test.requestDate}</td>
                  <td className="px-4 py-4">
                    <StatusBadge label={test.priority} tone={PRIORITY_TONE[test.priority]} />
                  </td>
                  <td className="px-4 py-4 font-medium text-[#8e998e]">{test.soilTestId}</td>
                  <td className="px-4 py-4 text-right">
                    <Link
                      href="/soil/assign-employee"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#2e7d32] bg-white px-4 py-2 text-[13px] font-semibold text-[#2e7d32] hover:bg-[#2e7d32]/5"
                    >
                      Assign
                      <span className="relative block size-3.5">
                        <Image src={ICON.userPlus} alt="" fill className="object-contain" />
                      </span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-6 py-4">
          <p className="text-sm text-[#556055]">
            Showing <span className="font-semibold text-[#1b221b]">1-7</span> of{" "}
            <span className="font-semibold text-[#1b221b]">38</span> entries
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="flex items-center justify-center rounded-md border border-line p-2"
              aria-label="Previous page"
            >
              <span className="relative block size-3.5">
                <Image src={ICON.chevronLeft} alt="" fill className="object-contain" />
              </span>
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                type="button"
                className={`flex size-8 items-center justify-center rounded-md text-[13px] font-semibold ${
                  page === 1
                    ? "bg-[#2e7d32] text-white"
                    : "border border-line bg-white text-[#556055]"
                }`}
              >
                {page}
              </button>
            ))}
            <span className="w-4 text-center text-[13px] text-[#8e998e]">...</span>
            <button
              type="button"
              className="flex size-8 items-center justify-center rounded-md border border-line bg-white text-[13px] text-[#556055]"
            >
              6
            </button>
            <button
              type="button"
              className="flex items-center justify-center rounded-md border border-line p-2"
              aria-label="Next page"
            >
              <span className="relative block size-3.5">
                <Image src={ICON.chevronRight} alt="" fill className="object-contain" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
