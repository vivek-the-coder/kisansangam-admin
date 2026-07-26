"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const ASSET = "/figma-assets/weather-alert-rules-management";

const ICON = {
  cloudSync: `${ASSET}/icon-03.svg`,
  bell: `${ASSET}/icon-06.svg`,
  checkCircle: `${ASSET}/icon-09.svg`,
  liveDot: `${ASSET}/icon-12.svg`,
  snowflake: `${ASSET}/icon-13.svg`,
  cloudLightning: `${ASSET}/icon-14.svg`,
  wind: `${ASSET}/icon-15.svg`,
  eye: `${ASSET}/icon-16.svg`,
  refreshCw: `${ASSET}/icon-17.svg`,
  plus: `${ASSET}/icon-18.svg`,
  download: `${ASSET}/icon-19.svg`,
  shieldCheck: `${ASSET}/icon-20.svg`,
};

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
      <path
        d="M17.5 17.5 13.88 13.88M15.83 9.17a6.67 6.67 0 1 1-13.33 0 6.67 6.67 0 0 1 13.33 0Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MapIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
      <path
        d="M7.5 2.7v12.5m5-15.4v12.5M2.6 5.07 6.75 3.03a1.67 1.67 0 0 1 1.5 0l3.5 1.75a1.67 1.67 0 0 0 1.5 0l3.7-1.85v12.5l-3.7 1.85a1.67 1.67 0 0 1-1.5 0l-3.5-1.75a1.67 1.67 0 0 0-1.5 0L2.6 17.35V5.07Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloudRainIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M4 9.5a3 3 0 0 1 .6-5.95A4 4 0 0 1 12.2 5.5 2.5 2.5 0 0 1 11.5 10.5H4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M5 12.5 4.3 14M8 12.5l-.7 1.5M11 12.5l-.7 1.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function SunIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M8 1.5v1.6M8 12.9v1.6M14.5 8h-1.6M3.1 8H1.5M12.4 3.6l-1.13 1.13M4.73 11.27 3.6 12.4M12.4 12.4l-1.13-1.13M4.73 4.73 3.6 3.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden>
      <path d="M13.5 4.5 4.5 13.5M4.5 4.5l9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function EditIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden>
      <path
        d="M11.25 3.75 14.25 6.75M15.89 5.11a2.1 2.1 0 0 0-2.98-2.98L2.87 12.17a1.7 1.7 0 0 0-.38.62l-1 3.26a.34.34 0 0 0 .42.43l3.27-1a1.7 1.7 0 0 0 .62-.38l10.09-10.1Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden>
      <path
        d="M4.5 3.2v11.6a.8.8 0 0 0 1.22.68l9.28-5.8a.8.8 0 0 0 0-1.36l-9.28-5.8A.8.8 0 0 0 4.5 3.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrashIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden>
      <path
        d="M2.25 4.5h13.5M7.125 8.25v4.5M10.875 8.25v4.5M3.375 4.5l.675 9a1.8 1.8 0 0 0 1.8 1.65h6.3a1.8 1.8 0 0 0 1.8-1.65l.675-9M6.75 4.5v-1.8a.9.9 0 0 1 .9-.9h2.7a.9.9 0 0 1 .9.9v1.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type AlertType = "Rain" | "Heat" | "Cold" | "Wind" | "Storm";
type Priority = "Critical" | "Important" | "Medium";
type FilterTab = "All Rules" | "Rain" | "Heat" | "Cold" | "Wind" | "Storm" | "Crop-specific";

const ALERT_TYPE_STYLE: Record<
  AlertType,
  { bg: string; text: string; icon: React.ReactNode }
> = {
  Rain: { bg: "bg-[#eff6ff]", text: "text-[#2563eb]", icon: <CloudRainIcon className="size-3.5" /> },
  Heat: { bg: "bg-[#fef2f2]", text: "text-[#dc2626]", icon: <SunIcon className="size-3.5" /> },
  Cold: {
    bg: "bg-[#f0f9ff]",
    text: "text-[#0284c7]",
    icon: (
      <span className="relative block size-3.5">
        <Image src={ICON.snowflake} alt="" fill className="object-contain" />
      </span>
    ),
  },
  Wind: { bg: "bg-[#f1f5f9]", text: "text-[#475569]", icon: <Image src={ICON.wind} alt="" width={14} height={14} /> },
  Storm: {
    bg: "bg-[#f5f3ff]",
    text: "text-[#7c3aed]",
    icon: (
      <span className="relative block size-3.5">
        <Image src={ICON.cloudLightning} alt="" fill className="object-contain" />
      </span>
    ),
  },
};

const PRIORITY_STYLE: Record<Priority, { bg: string; text: string }> = {
  Critical: { bg: "bg-[#fee2e2]", text: "text-[#b91c1c]" },
  Important: { bg: "bg-[#ffedd5]", text: "text-[#c2410c]" },
  Medium: { bg: "bg-[#fef3c7]", text: "text-[#b45309]" },
};

type WeatherRule = {
  name: string;
  alertType: AlertType;
  condition: string;
  district: string;
  cropImpact: string;
  priority: Priority;
  status: "Active" | "Needs Review";
  messageTitle: string;
  messageBody: string;
  affectedCrops: string[];
  channels: { label: string; enabled: boolean }[];
};

const MOCK_RULES: WeatherRule[] = [
  {
    name: "Heavy Rain Warning",
    alertType: "Rain",
    condition: "Rainfall greater than 20 mm",
    district: "Anand",
    cropImpact: "Tomato, Cotton",
    priority: "Important",
    status: "Active",
    messageTitle: "Rain Expected",
    messageBody: "Rain expected tomorrow evening. Avoid fertilizer application.",
    affectedCrops: ["Tomato", "Cotton"],
    channels: [
      { label: "App Notification", enabled: true },
      { label: "SMS for Critical Alerts", enabled: true },
      { label: "Email", enabled: false },
    ],
  },
  {
    name: "Extreme Heat Alert",
    alertType: "Heat",
    condition: "Temperature greater than 40°C",
    district: "All Districts",
    cropImpact: "All Crops",
    priority: "Critical",
    status: "Active",
    messageTitle: "Extreme Heat Warning",
    messageBody: "Extreme heat expected. Irrigate fields early morning or late evening.",
    affectedCrops: ["All Crops"],
    channels: [
      { label: "App Notification", enabled: true },
      { label: "SMS for Critical Alerts", enabled: true },
      { label: "Email", enabled: true },
    ],
  },
  {
    name: "Cold Warning",
    alertType: "Cold",
    condition: "Temperature less than 8°C",
    district: "North Gujarat",
    cropImpact: "Wheat, Potato",
    priority: "Important",
    status: "Active",
    messageTitle: "Cold Wave Alert",
    messageBody: "Cold wave expected tonight. Cover young crops to prevent frost damage.",
    affectedCrops: ["Wheat", "Potato"],
    channels: [
      { label: "App Notification", enabled: true },
      { label: "SMS for Critical Alerts", enabled: false },
      { label: "Email", enabled: false },
    ],
  },
  {
    name: "High Wind Alert",
    alertType: "Wind",
    condition: "Wind speed greater than 25 km/h",
    district: "Coastal Areas",
    cropImpact: "Banana, Cotton",
    priority: "Medium",
    status: "Needs Review",
    messageTitle: "High Wind Advisory",
    messageBody: "High winds expected. Provide support stakes for tall crops.",
    affectedCrops: ["Banana", "Cotton"],
    channels: [
      { label: "App Notification", enabled: true },
      { label: "SMS for Critical Alerts", enabled: false },
      { label: "Email", enabled: false },
    ],
  },
  {
    name: "Cyclonic Storm",
    alertType: "Storm",
    condition: "Pressure less than 980 hPa",
    district: "Kutch",
    cropImpact: "All Crops",
    priority: "Critical",
    status: "Active",
    messageTitle: "Cyclonic Storm Warning",
    messageBody: "Cyclonic storm approaching. Harvest ready crops and secure equipment.",
    affectedCrops: ["All Crops"],
    channels: [
      { label: "App Notification", enabled: true },
      { label: "SMS for Critical Alerts", enabled: true },
      { label: "Email", enabled: true },
    ],
  },
];

const FILTER_TABS: FilterTab[] = ["All Rules", "Rain", "Heat", "Cold", "Wind", "Storm", "Crop-specific"];

function StatCard({
  label,
  value,
  icon,
  liveBadge,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  liveBadge?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <div className="flex size-10 items-center justify-center rounded-lg border border-line bg-[#f8fafc]">
          {icon}
        </div>
        {liveBadge && (
          <div className="flex items-center gap-1.5">
            <span className="relative block size-2">
              <Image src={ICON.liveDot} alt="" fill className="object-contain" />
            </span>
            <span className="text-xs font-semibold text-brand-primary">Live</span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium uppercase text-ink-muted">{label}</p>
        <p className="text-2xl font-bold text-ink">{value}</p>
      </div>
    </div>
  );
}

export function WeatherAlertRulesManagementScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All Rules");
  const [selectedRule, setSelectedRule] = useState<WeatherRule | null>(MOCK_RULES[0] ?? null);

  const filteredRules = useMemo(() => {
    let filtered = MOCK_RULES;

    if (activeFilter === "Crop-specific") {
      filtered = filtered.filter((r) => r.cropImpact !== "All Crops");
    } else if (activeFilter !== "All Rules") {
      filtered = filtered.filter((r) => r.alertType === activeFilter);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.district.toLowerCase().includes(q) ||
          r.cropImpact.toLowerCase().includes(q),
      );
    }

    return filtered;
  }, [searchQuery, activeFilter]);

  return (
    <div className="flex h-full w-full font-geist">
      {/* Main Content */}
      <div className="flex flex-1 flex-col gap-8 overflow-auto p-8" data-node-id="1:4559">
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            <span className="relative block size-[18px]">
              <Image src={ICON.refreshCw} alt="" fill className="object-contain" />
            </span>
            Sync Weather
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            <span className="relative block size-[18px]">
              <Image src={ICON.download} alt="" fill className="object-contain" />
            </span>
            Export
          </button>
          <Link
            href="/data/weather-alerts/add"
            className="flex items-center gap-2 rounded-lg border border-brand-primary bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary/90"
          >
            <span className="relative block size-[18px]">
              <Image src={ICON.plus} alt="" fill className="object-contain" />
            </span>
            Add Alert Rule
          </Link>
        </div>

        {/* Search */}
        <div className="flex items-center gap-3 rounded-lg border border-line bg-white px-4 py-3">
          <SearchIcon className="size-5 text-[#94a3b8]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search alert rule, district, crop..."
            className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-[#94a3af]"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-5">
          <StatCard
            label="Active Rules"
            value="42"
            icon={
              <span className="relative block size-5">
                <Image src={ICON.shieldCheck} alt="" fill className="object-contain" />
              </span>
            }
          />
          <StatCard
            label="Alerts Sent Today"
            value="328"
            icon={
              <span className="relative block size-5">
                <Image src={ICON.bell} alt="" fill className="object-contain" />
              </span>
            }
          />
          <StatCard label="Districts Covered" value="16" icon={<MapIcon className="size-5 text-[#475569]" />} />
          <StatCard
            label="Last Weather Sync"
            value="15 min ago"
            liveBadge
            icon={
              <span className="relative block size-5">
                <Image src={ICON.cloudSync} alt="" fill className="object-contain" />
              </span>
            }
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-8 border-b border-line">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`border-b-2 pb-3 text-sm font-medium transition-colors ${
                activeFilter === tab
                  ? "border-brand-primary font-bold text-brand-primary"
                  : "border-transparent text-[#475569] hover:text-ink"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-line shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f8fafc]">
              <tr className="border-b border-line text-xs font-semibold uppercase text-[#94a3b8]">
                <th className="px-6 py-3">Rule Name</th>
                <th className="px-4 py-3">Alert Type</th>
                <th className="px-4 py-3">Condition</th>
                <th className="px-4 py-3">District</th>
                <th className="px-4 py-3">Crop Impact</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRules.map((rule) => {
                const alertStyle = ALERT_TYPE_STYLE[rule.alertType];
                const priorityStyle = PRIORITY_STYLE[rule.priority];
                return (
                  <tr
                    key={rule.name}
                    className={`cursor-pointer border-b border-line/70 transition-colors hover:bg-gray-50 ${
                      selectedRule?.name === rule.name ? "bg-green-50/30" : ""
                    }`}
                    onClick={() => setSelectedRule(rule)}
                  >
                    <td className="px-6 py-4 font-semibold text-ink">{rule.name}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ${alertStyle.bg} ${alertStyle.text}`}
                      >
                        {alertStyle.icon}
                        {rule.alertType}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[#475569]">{rule.condition}</td>
                    <td className="px-4 py-4 text-[#475569]">{rule.district}</td>
                    <td className="px-4 py-4 text-[#475569]">{rule.cropImpact}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-md px-2 py-1 text-xs font-semibold ${priorityStyle.bg} ${priorityStyle.text}`}
                      >
                        {rule.priority}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge
                        label={rule.status}
                        tone={rule.status === "Active" ? "success" : "warn"}
                      />
                    </td>
                    <td className="px-4 py-4 text-center">
                      <Link
                        href="/data/weather-alerts/edit"
                        onClick={(e) => e.stopPropagation()}
                        className="font-semibold text-[#2563eb] hover:underline"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Panel */}
      {selectedRule && (
        <div className="flex w-[340px] flex-col gap-8 overflow-auto bg-white p-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-ink">Rule Detail</h2>
            <button
              type="button"
              onClick={() => setSelectedRule(null)}
              className="flex items-center justify-center gap-2 rounded-lg border border-line px-3 py-2 text-ink hover:bg-gray-50"
            >
              <XIcon className="size-[18px]" />
            </button>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase text-[#94a3b8]">Rule Name</p>
              <p className="text-lg font-semibold text-ink">{selectedRule.name}</p>
            </div>

            <div className="flex gap-6">
              <div className="flex flex-1 flex-col gap-1">
                <p className="text-xs font-medium uppercase text-[#94a3b8]">Alert Type</p>
                <span
                  className={`inline-flex w-fit items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ${ALERT_TYPE_STYLE[selectedRule.alertType].bg} ${ALERT_TYPE_STYLE[selectedRule.alertType].text}`}
                >
                  {ALERT_TYPE_STYLE[selectedRule.alertType].icon}
                  {selectedRule.alertType}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <p className="text-xs font-medium uppercase text-[#94a3b8]">Priority</p>
                <span
                  className={`inline-flex w-fit rounded-md px-2 py-1 text-xs font-semibold ${PRIORITY_STYLE[selectedRule.priority].bg} ${PRIORITY_STYLE[selectedRule.priority].text}`}
                >
                  {selectedRule.priority}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase text-[#94a3b8]">Condition</p>
              <p className="text-[15px] text-[#475569]">{selectedRule.condition}</p>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-xs font-medium uppercase text-[#94a3b8]">District</p>
              <p className="text-[15px] text-[#475569]">{selectedRule.district}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium uppercase text-[#94a3b8]">Message Preview</p>
            <div className="flex flex-col gap-2 rounded-xl border border-[#cbd5e1] bg-[#f1f5f9] p-4">
              <div className="flex items-center gap-2">
                <span className="relative block size-4">
                  <Image src={ICON.bell} alt="" fill className="object-contain" />
                </span>
                <p className="text-[13px] font-bold text-ink">{selectedRule.messageTitle}</p>
              </div>
              <p className="text-sm leading-[1.5] text-[#475569]">{selectedRule.messageBody}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium uppercase text-[#94a3b8]">Affected Crops</p>
            <div className="flex flex-wrap gap-2">
              {selectedRule.affectedCrops.map((crop) => (
                <span
                  key={crop}
                  className="rounded-md border border-line bg-[#f8fafc] px-2.5 py-1 text-[13px] text-ink"
                >
                  {crop}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-xs font-medium uppercase text-[#94a3b8]">Delivery Channels</p>
            <div className="flex flex-col gap-2.5">
              {selectedRule.channels.map((channel) => (
                <div key={channel.label} className="flex items-center justify-between">
                  <p
                    className={`text-sm ${channel.enabled ? "text-[#475569]" : "text-[#94a3b8]"}`}
                  >
                    {channel.label}
                  </p>
                  {channel.enabled ? (
                    <span className="relative block size-[18px]">
                      <Image src={ICON.checkCircle} alt="" fill className="object-contain" />
                    </span>
                  ) : (
                    <span className="block size-[18px] rounded-full border-2 border-[#cbd5e1]" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href="/data/weather-alerts/edit"
              className="flex items-center justify-center gap-2 rounded-lg border border-brand-primary bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary/90"
            >
              <EditIcon className="size-[18px]" />
              Edit Rule
            </Link>
            <div className="flex gap-3">
              <Link
                href="/data/weather-alerts/test"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
              >
                <PlayIcon className="size-[18px]" />
                Test Alert
              </Link>
              <Link
                href="/data/weather-alerts/message-preview"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
              >
                <span className="relative block size-[18px]">
                  <Image src={ICON.eye} alt="" fill className="object-contain" />
                </span>
                Preview
              </Link>
            </div>
            <Link
              href="/data/weather-alerts/disable"
              className="flex items-center justify-center gap-2 rounded-lg border border-[#ef4444] px-4 py-2.5 text-sm font-semibold text-[#ef4444] hover:bg-red-50"
            >
              <TrashIcon className="size-[18px]" />
              Disable Rule
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
