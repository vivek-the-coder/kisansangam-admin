"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const ASSET = "/figma-assets/language-content-management";

type FilterTab = "All Content" | "English" | "Hindi" | "Gujarati" | "Missing Translation" | "Needs Review";

type ContentRow = {
  key: string;
  screen: string;
  english: string;
  englishCount: string;
  hindi: string;
  hindiCount: string;
  gujarati: string | null;
  gujaratiCount: string;
  status: "Complete" | "Missing Gujarati";
  action: "Edit" | "Add";
};

const MOCK_KEYS: ContentRow[] = [
  {
    key: "dashboard.title",
    screen: "Dashboard",
    english: "Farm Dashboard",
    englishCount: "15/100",
    hindi: "फार्म डैशबोर्ड",
    hindiCount: "14/100",
    gujarati: "ફાર્મ ડેશબોર્ડ",
    gujaratiCount: "13/100",
    status: "Complete",
    action: "Edit",
  },
  {
    key: "soil.report.ready",
    screen: "Soil Test",
    english: "Soil report ready",
    englishCount: "18/100",
    hindi: "मिट्टी रिपोर्ट तैयार है",
    hindiCount: "22/100",
    gujarati: "માટી રિપોર્ટ તૈયાર છે",
    gujaratiCount: "20/100",
    status: "Complete",
    action: "Edit",
  },
  {
    key: "market.price.alert",
    screen: "Market",
    english: "Price alert",
    englishCount: "12/100",
    hindi: "मूल्य चेतावनी",
    hindiCount: "13/100",
    gujarati: "ભાવ ચેતવણી",
    gujaratiCount: "11/100",
    status: "Complete",
    action: "Edit",
  },
  {
    key: "lease.request.sent",
    screen: "Land Leasing",
    english: "Lease request sent",
    englishCount: "19/100",
    hindi: "पट्टा अनुरोध भेजा गया",
    hindiCount: "21/100",
    gujarati: null,
    gujaratiCount: "0/100",
    status: "Missing Gujarati",
    action: "Add",
  },
  {
    key: "fertilizer.guide.title",
    screen: "Crop Guide",
    english: "Fertilizer Guide",
    englishCount: "17/100",
    hindi: "उर्વરક ગાઈડ",
    hindiCount: "11/100",
    gujarati: "ખાતર માર્ગદર્શન",
    gujaratiCount: "15/100",
    status: "Complete",
    action: "Edit",
  },
];

const FILTER_TABS: FilterTab[] = [
  "All Content",
  "English",
  "Hindi",
  "Gujarati",
  "Missing Translation",
  "Needs Review",
];

function StatCard({
  label,
  value,
  valueColor,
  icon,
}: {
  label: string;
  value: string;
  valueColor?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-[#6b7280]">{label}</p>
        {icon}
      </div>
      <p className="text-2xl font-bold" style={{ color: valueColor ?? "#111827" }}>
        {value}
      </p>
    </div>
  );
}

export function LanguageContentManagementScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All Content");
  const [selectedKey, setSelectedKey] = useState<ContentRow | null>(MOCK_KEYS[1] ?? null);

  const filteredKeys = useMemo(() => {
    let filtered = MOCK_KEYS;

    if (activeFilter === "Missing Translation" || activeFilter === "Needs Review") {
      filtered = filtered.filter((k) => k.status === "Missing Gujarati");
    } else if (activeFilter !== "All Content") {
      filtered = filtered.filter((k) =>
        activeFilter === "English"
          ? true
          : activeFilter === "Hindi"
            ? true
            : k.gujarati !== null,
      );
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (k) => k.key.toLowerCase().includes(q) || k.screen.toLowerCase().includes(q),
      );
    }

    return filtered;
  }, [searchQuery, activeFilter]);

  return (
    <div className="flex h-full w-full font-geist" data-node-id="1:5177">
      {/* Main Content */}
      <div className="flex flex-1 flex-col gap-6 overflow-auto p-8">
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] hover:bg-gray-50"
          >
            Export
          </button>
          <button
            type="button"
            className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] hover:bg-gray-50"
          >
            Import Content
          </button>
          <Link
            href="/data/language/add"
            className="flex items-center gap-2 rounded-lg bg-[#16a34a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#16a34a]/90"
          >
            Add Translation
          </Link>
        </div>

        <div className="flex max-w-[480px] items-center gap-3 rounded-lg border border-[#e5e7eb] bg-white px-4 py-3">
          <Image src={`${ASSET}/search.svg`} alt="" width={18} height={18} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search screen text, language, key..."
            className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-[#9ca3af]"
          />
        </div>

        {/* Summary Row */}
        <div className="flex gap-5">
          <StatCard
            label="Languages"
            value="3"
            icon={<Image src={`${ASSET}/languages.svg`} alt="" width={32} height={32} />}
          />
          <StatCard label="Content Keys" value="1,248" />
          <StatCard
            label="Missing Translations"
            value="36"
            valueColor="#f59e0b"
            icon={
              <span className="flex size-8 items-center justify-center rounded-md bg-[#f5f6fa]">
                <Image src={`${ASSET}/alert-circle.svg`} alt="" width={16} height={16} />
              </span>
            }
          />
          <StatCard label="Last Updated" value="Yesterday" />
        </div>

        {/* Table Card */}
        <div className="flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-card">
          <div className="flex gap-6 border-b border-[#e5e7eb] px-6 pt-4">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`border-b-2 pb-3 text-sm ${
                  activeFilter === tab
                    ? "border-[#16a34a] font-semibold text-[#16a34a]"
                    : "border-transparent font-medium text-[#6b7280] hover:text-ink"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <table className="w-full text-left text-sm">
            <thead className="bg-[#f5f6fa]">
              <tr className="text-xs font-bold text-[#6b7280]">
                <th className="px-6 py-3">CONTENT KEY</th>
                <th className="px-3 py-3">SCREEN</th>
                <th className="px-3 py-3">ENGLISH</th>
                <th className="px-3 py-3">HINDI</th>
                <th className="px-3 py-3">GUJARATI</th>
                <th className="px-3 py-3">STATUS</th>
                <th className="px-3 py-3 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody>
              {filteredKeys.map((row) => (
                <tr
                  key={row.key}
                  className={`border-t border-[#e5e7eb] transition-colors hover:bg-gray-50 ${
                    selectedKey?.key === row.key ? "bg-green-50/30" : ""
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-[#6b7280]">{row.key}</td>
                  <td className="px-3 py-4 text-ink">{row.screen}</td>
                  <td className="max-w-[140px] truncate px-3 py-4 text-ink">{row.english}</td>
                  <td className="max-w-[140px] truncate px-3 py-4 text-ink">{row.hindi}</td>
                  <td className="max-w-[140px] truncate px-3 py-4 text-ink">
                    {row.gujarati ?? (
                      <span className="inline-flex rounded-md bg-[#fff7ed] px-2 py-1 text-xs font-bold text-[#f59e0b]">
                        Missing
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-4">
                    <StatusBadge
                      label={row.status}
                      tone={row.status === "Complete" ? "success" : "warn"}
                    />
                  </td>
                  <td className="px-3 py-4 text-right">
                    {row.action === "Add" ? (
                      <Link
                        href="/data/language/add"
                        className="font-semibold text-[#f59e0b] hover:underline"
                      >
                        Add
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedKey(row)}
                        className="font-semibold text-[#16a34a] hover:underline"
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex items-center justify-between p-6">
            <p className="text-[13px] text-[#6b7280]">Showing 1-10 of 1,248 keys</p>
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-lg border border-[#e5e7eb] px-4 py-2.5 text-sm font-semibold text-[#111827] hover:bg-gray-50"
              >
                Previous
              </button>
              <button
                type="button"
                className="rounded-lg border border-[#e5e7eb] px-4 py-2.5 text-sm font-semibold text-[#111827] hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor Panel */}
      {selectedKey && (
        <div className="flex w-[320px] flex-col gap-6 border-l border-[#e5e7eb] bg-white p-6">
          <div className="flex flex-col gap-1">
            <p className="text-[13px] font-bold text-[#6b7280]">{selectedKey.key}</p>
            <span className="inline-flex w-fit rounded-md bg-[#f3e8ff] px-2 py-1 text-xs font-bold text-[#9333ea]">
              {selectedKey.screen}
            </span>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase text-[#6b7280]">English</p>
                <p className="text-[11px] text-[#9ca3af]">{selectedKey.englishCount}</p>
              </div>
              <div className="rounded-lg border border-[#e5e7eb] p-3">
                <p className="text-sm leading-[1.4] text-ink">{selectedKey.english}</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase text-[#6b7280]">Hindi</p>
                <p className="text-[11px] text-[#9ca3af]">{selectedKey.hindiCount}</p>
              </div>
              <div className="rounded-lg border border-[#e5e7eb] p-3">
                <p className="text-sm leading-[1.4] text-ink">{selectedKey.hindi}</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase text-[#6b7280]">Gujarati</p>
                <p className="text-[11px] text-[#9ca3af]">{selectedKey.gujaratiCount}</p>
              </div>
              <div className="rounded-lg border border-[#e5e7eb] p-3">
                <p className="text-sm leading-[1.4] text-ink">
                  {selectedKey.gujarati ?? "—"}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-semibold uppercase text-[#6b7280]">Status</p>
              <StatusBadge
                label={selectedKey.status}
                tone={selectedKey.status === "Complete" ? "success" : "warn"}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase text-[#6b7280]">App Preview</p>
            <div className="flex flex-col gap-3 rounded-xl bg-[#1e293b] p-4">
              <div className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-[#334155]">
                  <Image src={`${ASSET}/file-text.svg`} alt="" width={16} height={16} />
                </span>
                <div className="flex flex-col gap-0.5">
                  <p className="text-[13px] font-semibold text-white">
                    {selectedKey.gujarati ?? selectedKey.english}
                  </p>
                  <p className="text-[11px] text-[#94a3b8]">View details in the menu</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href="/data/language/save-success"
              className="rounded-lg bg-[#16a34a] py-2.5 text-center text-sm font-semibold text-white hover:bg-[#16a34a]/90"
            >
              Save Translation
            </Link>
            <Link
              href="/data/language/auto-fill"
              className="flex items-center justify-center gap-2 rounded-lg border border-[#e5e7eb] py-2.5 text-sm font-semibold text-[#111827] hover:bg-gray-50"
            >
              <Image src={`${ASSET}/sparkles.svg`} alt="" width={16} height={16} />
              Auto-fill Draft
            </Link>
            <Link
              href="/data/language/mark-reviewed"
              className="rounded-lg border border-[#e5e7eb] py-2.5 text-center text-sm font-semibold text-[#111827] hover:bg-gray-50"
            >
              Mark Reviewed
            </Link>
            <Link
              href="/data/language/request-review"
              className="rounded-lg border border-[#e5e7eb] py-2.5 text-center text-sm font-semibold text-[#111827] hover:bg-gray-50"
            >
              Request Review
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
