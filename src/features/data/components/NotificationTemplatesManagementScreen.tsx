"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const ASSET = "/figma-assets/notification-templates-management";

type ChannelLabel = "App" | "SMS" | "Email";

type FilterTab =
  | "All Templates"
  | "App"
  | "SMS"
  | "Email"
  | "Weather"
  | "Crop"
  | "Market"
  | "Soil Test"
  | "Subscription"
  | "Land Leasing";

const CHANNEL_STYLES: Record<ChannelLabel, { bg: string; text: string }> = {
  App: { bg: "#eff6ff", text: "#3b82f6" },
  SMS: { bg: "#f5f3ff", text: "#8b5cf6" },
  Email: { bg: "#f0fdfa", text: "#14b8a6" },
};

type NotificationTemplate = {
  name: string;
  category: string;
  channels: ChannelLabel[];
  language: string;
  status: "Active" | "Needs Review";
  lastUpdated: string;
  action: "Edit" | "Review";
  preview: string;
  variables: string[];
};

const MOCK_TEMPLATES: NotificationTemplate[] = [
  {
    name: "Rain Warning Alert",
    category: "Weather",
    channels: ["App", "SMS"],
    language: "English, Hindi, Gujarati",
    status: "Active",
    lastUpdated: "Today",
    action: "Edit",
    preview: "Heavy rainfall expected near {{farm_location}} in the next 24 hours. Please take precautions.",
    variables: ["{{farmer_name}}", "{{farm_location}}", "{{weather_condition}}"],
  },
  {
    name: "Irrigation Reminder",
    category: "Crop",
    channels: ["App"],
    language: "English, Hindi, Gujarati",
    status: "Active",
    lastUpdated: "Yesterday",
    action: "Edit",
    preview: "It's time to irrigate your {{crop_name}} field at {{farm_location}}.",
    variables: ["{{farmer_name}}", "{{crop_name}}", "{{farm_location}}"],
  },
  {
    name: "Soil Report Ready",
    category: "Soil Test",
    channels: ["App", "SMS"],
    language: "English, Hindi, Gujarati",
    status: "Active",
    lastUpdated: "Today",
    action: "Edit",
    preview: "Your soil report is ready. Soil Test ID: {{soil_test_id}}",
    variables: ["{{farmer_name}}", "{{soil_test_id}}", "{{farm_location}}"],
  },
  {
    name: "Payment Failed",
    category: "Subscription",
    channels: ["App", "SMS", "Email"],
    language: "English",
    status: "Needs Review",
    lastUpdated: "5 days ago",
    action: "Review",
    preview: "Your payment for {{plan_name}} could not be processed. Please retry to avoid interruption.",
    variables: ["{{farmer_name}}", "{{plan_name}}", "{{due_amount}}"],
  },
  {
    name: "Lease Request Approved",
    category: "Land Leasing",
    channels: ["App", "SMS"],
    language: "English, Hindi",
    status: "Active",
    lastUpdated: "2 days ago",
    action: "Edit",
    preview: "Your land lease request for {{listing_name}} has been approved.",
    variables: ["{{farmer_name}}", "{{listing_name}}", "{{lease_id}}"],
  },
];

const FILTER_TABS: FilterTab[] = [
  "All Templates",
  "App",
  "SMS",
  "Email",
  "Weather",
  "Crop",
  "Market",
  "Soil Test",
  "Subscription",
  "Land Leasing",
];

const CHANNEL_FILTERS: ChannelLabel[] = ["App", "SMS", "Email"];

function StatCard({
  label,
  value,
  iconSrc,
}: {
  label: string;
  value: string;
  iconSrc: string;
}) {
  return (
    <div className="flex flex-1 flex-col gap-4 rounded-xl bg-white p-5 shadow-card">
      <div className="flex size-10 items-center justify-center rounded-lg bg-[#f5f6fa]">
        <Image src={iconSrc} alt="" width={20} height={20} />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-[13px] font-medium text-[#9ca3af]">{label}</p>
        <p className="text-2xl font-bold text-ink">{value}</p>
      </div>
    </div>
  );
}

export function NotificationTemplatesManagementScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All Templates");
  const [selectedTemplate, setSelectedTemplate] = useState<NotificationTemplate | null>(
    MOCK_TEMPLATES[2] ?? null,
  );
  const [activeLang, setActiveLang] = useState<"English" | "Hindi" | "Gujarati">("English");

  const filteredTemplates = useMemo(() => {
    let filtered = MOCK_TEMPLATES;

    if (activeFilter !== "All Templates") {
      if ((CHANNEL_FILTERS as string[]).includes(activeFilter)) {
        filtered = filtered.filter((t) => t.channels.includes(activeFilter as ChannelLabel));
      } else {
        filtered = filtered.filter((t) => t.category === activeFilter);
      }
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.channels.some((c) => c.toLowerCase().includes(q)),
      );
    }

    return filtered;
  }, [searchQuery, activeFilter]);

  return (
    <div className="flex h-full w-full font-geist" data-node-id="1:4909">
      {/* Main Content */}
      <div className="flex flex-1 flex-col gap-6 overflow-auto p-8">
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-semibold text-[#4b5563] hover:bg-gray-50"
          >
            Send Test
          </button>
          <button
            type="button"
            className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-semibold text-[#4b5563] hover:bg-gray-50"
          >
            Export
          </button>
          <Link
            href="/data/notifications/add"
            className="flex items-center gap-2 rounded-lg bg-[#16a34a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#16a34a]/90"
          >
            Add Template
          </Link>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-[#e5e7eb] bg-white px-4 py-3">
          <Image src={`${ASSET}/search.svg`} alt="" width={20} height={20} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search template, category, channel…"
            className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-[#9ca3af]"
          />
        </div>

        {/* Summary Row */}
        <div className="flex gap-5">
          <StatCard label="Total Templates" value="96" iconSrc={`${ASSET}/file-text.svg`} />
          <StatCard label="Active Templates" value="88" iconSrc={`${ASSET}/check-circle.svg`} />
          <StatCard label="SMS Templates" value="24" iconSrc={`${ASSET}/message-square.svg`} />
          <StatCard label="Needs Review" value="5" iconSrc={`${ASSET}/alert-circle.svg`} />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-1">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveFilter(tab)}
              className={`rounded-[20px] px-3.5 py-2 text-sm font-semibold transition-colors ${
                activeFilter === tab
                  ? "bg-[#16a34a] text-white"
                  : "border border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-gray-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-[#e5e7eb]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f5f6fa]">
              <tr className="text-xs font-bold uppercase text-[#9ca3af]">
                <th className="px-6 py-3.5">Template Name</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Channel</th>
                <th className="px-4 py-3.5">Language</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Last Updated</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTemplates.map((template) => (
                <tr
                  key={template.name}
                  className={`cursor-pointer border-t border-[#e5e7eb] transition-colors hover:bg-gray-50 ${
                    selectedTemplate?.name === template.name ? "bg-green-50/30" : ""
                  }`}
                  onClick={() => setSelectedTemplate(template)}
                >
                  <td className="px-6 py-4 font-semibold text-ink">{template.name}</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex rounded-md bg-[#f5f6fa] px-2 py-1 text-xs font-semibold text-[#4b5563]">
                      {template.category}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-1">
                      {template.channels.map((channel) => (
                        <span
                          key={channel}
                          className="inline-flex rounded-md px-2 py-1 text-xs font-semibold"
                          style={{
                            backgroundColor: CHANNEL_STYLES[channel].bg,
                            color: CHANNEL_STYLES[channel].text,
                          }}
                        >
                          {channel}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-[#4b5563]">{template.language}</td>
                  <td className="px-4 py-4">
                    <StatusBadge
                      label={template.status}
                      tone={template.status === "Active" ? "success" : "warn"}
                    />
                  </td>
                  <td className="px-4 py-4 text-[#9ca3af]">{template.lastUpdated}</td>
                  <td className="px-4 py-4 text-right">
                    <Link
                      href={
                        template.action === "Review"
                          ? "/data/notifications/preview"
                          : "/data/notifications/edit"
                      }
                      className={`font-bold hover:underline ${
                        template.action === "Review" ? "text-[#f59e0b]" : "text-[#16a34a]"
                      }`}
                    >
                      {template.action}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Panel */}
      {selectedTemplate && (
        <div className="flex w-[320px] flex-col gap-6 border-l border-[#e5e7eb] bg-white p-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-bold text-ink">{selectedTemplate.name}</h2>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex rounded-md bg-[#f5f6fa] px-2 py-1 text-xs font-semibold text-[#4b5563]">
                {selectedTemplate.category}
              </span>
              {selectedTemplate.channels.map((channel) => (
                <span
                  key={channel}
                  className="inline-flex rounded-md px-2 py-1 text-xs font-semibold"
                  style={{
                    backgroundColor: CHANNEL_STYLES[channel].bg,
                    color: CHANNEL_STYLES[channel].text,
                  }}
                >
                  {channel}
                </span>
              ))}
            </div>
          </div>

          <div className="flex overflow-hidden rounded-lg border border-[#e5e7eb]">
            {(["English", "Hindi", "Gujarati"] as const).map((lang, idx) => (
              <button
                key={lang}
                type="button"
                onClick={() => setActiveLang(lang)}
                className={`flex-1 py-2.5 text-[13px] ${
                  idx > 0 ? "border-l border-[#e5e7eb]" : ""
                } ${
                  activeLang === lang
                    ? "bg-[#f5f6fa] font-bold text-[#16a34a]"
                    : "bg-white font-medium text-[#4b5563]"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-xs font-bold uppercase text-[#9ca3af]">Message Preview</p>
            <div className="rounded-lg border border-[#e5e7eb] bg-[#f9fafb] p-4">
              <p className="font-mono text-[13px] leading-[1.6] text-[#4b5563]">
                {selectedTemplate.preview.split(/(\{\{[^}]+\}\})/g).map((part, idx) =>
                  part.startsWith("{{") ? (
                    <span key={idx} className="font-semibold text-[#4338ca]">
                      {part}
                    </span>
                  ) : (
                    <span key={idx}>{part}</span>
                  ),
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-bold uppercase text-[#9ca3af]">Available Variables</p>
            <div className="flex flex-wrap gap-2">
              {selectedTemplate.variables.map((variable) => (
                <span
                  key={variable}
                  className="rounded bg-[#e0e7ff] px-2 py-1 font-mono text-[11px] text-[#4338ca]"
                >
                  {variable}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-6">
            <button
              type="button"
              className="rounded-lg bg-[#16a34a] py-3 text-center text-sm font-semibold text-white hover:bg-[#16a34a]/90"
            >
              Save Changes
            </button>
            <Link
              href="/data/notifications/edit"
              className="rounded-lg border border-[#e5e7eb] py-2.5 text-center text-sm font-semibold text-[#4b5563] hover:bg-gray-50"
            >
              Edit Template
            </Link>
            <Link
              href="/data/notifications/preview"
              className="rounded-lg border border-[#e5e7eb] py-2.5 text-center text-sm font-semibold text-[#4b5563] hover:bg-gray-50"
            >
              Preview Message
            </Link>
            <Link
              href="/data/notifications/send-test"
              className="rounded-lg border border-[#e5e7eb] py-2.5 text-center text-sm font-semibold text-[#4b5563] hover:bg-gray-50"
            >
              Send Test
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
