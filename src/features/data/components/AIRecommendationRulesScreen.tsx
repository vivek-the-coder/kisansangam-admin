"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const ASSET = "/figma-assets/ai-recommendation-rules";

type FilterTab =
  | "All Rules"
  | "Crop Suitability"
  | "Yield Prediction"
  | "Profit Prediction"
  | "Soil Mapping"
  | "Market Influence"
  | "Season Rules";

type WeightFactor = { label: string; pct: number; color: string };

type RuleRow = {
  name: string;
  category: FilterTab;
  crop: string;
  factors: string[];
  impact: string;
  impactColor: string;
  model: string;
  status: "Active" | "Review";
  action: "Review" | "Update" | "Edit";
  weights: WeightFactor[];
  simulation: { location: string; soilType: string; season: string; suitability: string; profit: string };
};

const MOCK_RULES: RuleRow[] = [
  {
    name: "Tomato Suitability Rule",
    category: "Crop Suitability",
    crop: "Tomato",
    factors: ["Soil", "Season", "Moisture"],
    impact: "High",
    impactColor: "#16a34a",
    model: "v2.4",
    status: "Active",
    action: "Review",
    weights: [
      { label: "Soil Suitability", pct: 25, color: "#16a34a" },
      { label: "Season Match", pct: 20, color: "#16a34a" },
      { label: "Moisture", pct: 15, color: "#0277bd" },
      { label: "Market Demand", pct: 20, color: "#16a34a" },
      { label: "Profit Potential", pct: 20, color: "#16a34a" },
    ],
    simulation: {
      location: "Anand, Gujarat",
      soilType: "Black Soil",
      season: "Kharif",
      suitability: "92%",
      profit: "₹85,000",
    },
  },
  {
    name: "Cotton Black Soil Rule",
    category: "Soil Mapping",
    crop: "Cotton",
    factors: ["Soil Type", "pH", "Rainfall"],
    impact: "High",
    impactColor: "#16a34a",
    model: "v2.4",
    status: "Active",
    action: "Review",
    weights: [
      { label: "Soil Type Match", pct: 30, color: "#16a34a" },
      { label: "pH Compatibility", pct: 25, color: "#0277bd" },
      { label: "Rainfall Fit", pct: 20, color: "#16a34a" },
      { label: "Season Match", pct: 15, color: "#16a34a" },
      { label: "Market Demand", pct: 10, color: "#16a34a" },
    ],
    simulation: {
      location: "Bhuj, Gujarat",
      soilType: "Black Soil",
      season: "Kharif",
      suitability: "88%",
      profit: "₹62,000",
    },
  },
  {
    name: "Groundnut Profit Rule",
    category: "Profit Prediction",
    crop: "Groundnut",
    factors: ["Market Price", "Yield", "Input Cost"],
    impact: "Medium",
    impactColor: "#f59e0a",
    model: "v2.4",
    status: "Active",
    action: "Review",
    weights: [
      { label: "Market Price", pct: 35, color: "#16a34a" },
      { label: "Yield Estimate", pct: 30, color: "#16a34a" },
      { label: "Input Cost", pct: 20, color: "#0277bd" },
      { label: "Season Match", pct: 15, color: "#16a34a" },
    ],
    simulation: {
      location: "Junagadh, Gujarat",
      soilType: "Sandy Loam",
      season: "Kharif",
      suitability: "79%",
      profit: "₹48,000",
    },
  },
  {
    name: "Maize Yield Rule",
    category: "Yield Prediction",
    crop: "Maize",
    factors: ["Rainfall", "Temp"],
    impact: "Medium",
    impactColor: "#f59e0b",
    model: "v2.3",
    status: "Review",
    action: "Update",
    weights: [
      { label: "Rainfall", pct: 40, color: "#16a34a" },
      { label: "Temperature", pct: 30, color: "#0277bd" },
      { label: "Soil Moisture", pct: 30, color: "#16a34a" },
    ],
    simulation: {
      location: "Anand, Gujarat",
      soilType: "Loamy Soil",
      season: "Kharif",
      suitability: "68%",
      profit: "₹35,000",
    },
  },
  {
    name: "Market Demand Weight",
    category: "Market Influence",
    crop: "All Crops",
    factors: ["Price Trend", "Demand"],
    impact: "20%",
    impactColor: "#4b5563",
    model: "v2.4",
    status: "Active",
    action: "Edit",
    weights: [
      { label: "Price Trend", pct: 55, color: "#16a34a" },
      { label: "Demand Index", pct: 45, color: "#0277bd" },
    ],
    simulation: {
      location: "Ahmedabad, Gujarat",
      soilType: "Mixed",
      season: "All Seasons",
      suitability: "75%",
      profit: "₹52,000",
    },
  },
];

const FILTER_TABS: FilterTab[] = [
  "All Rules",
  "Crop Suitability",
  "Yield Prediction",
  "Profit Prediction",
  "Soil Mapping",
  "Market Influence",
  "Season Rules",
];

const ACTION_HREF: Record<RuleRow["action"], string> = {
  Review: "/data/ai-rules/review",
  Update: "/data/ai-rules/update",
  Edit: "/data/ai-rules/edit-weights",
};

const ACTION_COLOR: Record<RuleRow["action"], string> = {
  Review: "text-[#16a34a]",
  Update: "text-[#f59e0b]",
  Edit: "text-[#16a34a]",
};

function StatCard({
  label,
  value,
  iconSrc,
  dot,
}: {
  label: string;
  value: string;
  iconSrc: string;
  dot?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase text-[#9ca3af]">{label}</p>
        <span className="flex size-8 items-center justify-center rounded-lg bg-[#f5f6fa]">
          <Image src={iconSrc} alt="" width={18} height={18} />
        </span>
      </div>
      <div className="flex items-center gap-2">
        {dot ? <span className="size-2 rounded-full bg-[#16a34a]" /> : null}
        <p className="text-2xl font-bold text-ink">{value}</p>
      </div>
    </div>
  );
}

export function AIRecommendationRulesScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All Rules");
  const [selectedRule, setSelectedRule] = useState<RuleRow | null>(MOCK_RULES[0] ?? null);

  const filteredRules = useMemo(() => {
    let filtered = MOCK_RULES;

    if (activeFilter !== "All Rules") {
      filtered = filtered.filter((r) => r.category === activeFilter);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.crop.toLowerCase().includes(q) ||
          r.factors.some((f) => f.toLowerCase().includes(q)) ||
          r.model.toLowerCase().includes(q),
      );
    }

    return filtered;
  }, [searchQuery, activeFilter]);

  return (
    <div className="flex h-full w-full font-geist" data-node-id="1:5426">
      {/* Main Content */}
      <div className="flex flex-1 flex-col gap-6 overflow-auto p-8">
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-4 py-2 text-sm font-semibold text-[#111827] hover:bg-gray-50"
          >
            <Image src={`${ASSET}/refresh-cw.svg`} alt="" width={16} height={16} />
            Sync Model
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-[#e5e7eb] bg-white px-4 py-2 text-sm font-semibold text-[#111827] hover:bg-gray-50"
          >
            <Image src={`${ASSET}/download.svg`} alt="" width={16} height={16} />
            Export
          </button>
          <Link
            href="/data/ai-rules/review"
            className="flex items-center gap-2 rounded-lg bg-[#16a34a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#16a34a]/90"
          >
            <Image src={`${ASSET}/check-circle.svg`} alt="" width={16} height={16} />
            Review Rules
          </Link>
        </div>

        <div className="flex h-12 items-center gap-3 rounded-[10px] border border-[#e5e7eb] bg-white px-4">
          <Image src={`${ASSET}/search.svg`} alt="" width={20} height={20} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search crop, rule, factor, model..."
            className="flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-[#9ca3af]"
          />
        </div>

        {/* Summary Row */}
        <div className="flex gap-5">
          <StatCard label="Active Rules" value="128" iconSrc={`${ASSET}/shield-check.svg`} />
          <StatCard label="Crops Covered" value="86" iconSrc={`${ASSET}/sprout.svg`} />
          <StatCard label="Model Version" value="v2.4" iconSrc={`${ASSET}/brain.svg`} dot />
          <StatCard label="Needs Review" value="7" iconSrc={`${ASSET}/alert-circle.svg`} />
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-[#e5e7eb]">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveFilter(tab)}
              className={`border-b-[3px] px-1 py-3 text-sm ${
                activeFilter === tab
                  ? "border-[#16a34a] font-bold text-[#16a34a]"
                  : "border-transparent font-medium text-[#4b5563] hover:text-ink"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f5f6fa]">
              <tr className="text-xs font-bold text-[#4b5563]">
                <th className="px-6 py-3.5">Rule Name</th>
                <th className="px-3 py-3.5">Category</th>
                <th className="px-3 py-3.5">Crop</th>
                <th className="px-3 py-3.5">Input Factors</th>
                <th className="px-3 py-3.5">Impact</th>
                <th className="px-3 py-3.5">Model</th>
                <th className="px-3 py-3.5">Status</th>
                <th className="px-3 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRules.map((rule) => (
                <tr
                  key={rule.name}
                  className={`cursor-pointer border-t border-[#e5e7eb] transition-colors hover:bg-gray-50 ${
                    selectedRule?.name === rule.name ? "bg-green-50/30" : ""
                  }`}
                  onClick={() => setSelectedRule(rule)}
                >
                  <td className="px-6 py-4 font-semibold text-ink">{rule.name}</td>
                  <td className="px-3 py-4 text-[#4b5563]">{rule.category}</td>
                  <td className="px-3 py-4 text-[#4b5563]">{rule.crop}</td>
                  <td className="px-3 py-4">
                    <div className="flex flex-wrap gap-1">
                      {rule.factors.map((factor) => (
                        <span
                          key={factor}
                          className="rounded border border-[#e5e7eb] bg-[#f3f4f6] px-2 py-0.5 text-[11px] text-[#4b5563]"
                        >
                          {factor}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-3 py-4 font-semibold" style={{ color: rule.impactColor }}>
                    {rule.impact}
                  </td>
                  <td className="px-3 py-4 text-[#9ca3af]">{rule.model}</td>
                  <td className="px-3 py-4">
                    <StatusBadge
                      label={rule.status}
                      tone={rule.status === "Active" ? "success" : "warn"}
                    />
                  </td>
                  <td className="px-3 py-4 text-right">
                    <Link
                      href={ACTION_HREF[rule.action]}
                      onClick={(e) => e.stopPropagation()}
                      className={`font-bold hover:underline ${ACTION_COLOR[rule.action]}`}
                    >
                      {rule.action}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Panel */}
      {selectedRule && (
        <div className="flex w-[360px] flex-col gap-8 border-l border-[#e5e7eb] bg-white p-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <span className="inline-flex rounded-md bg-[#e1f5fe] px-2 py-1 text-[11px] font-bold uppercase text-[#0277bd]">
                {selectedRule.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedRule(null)}
                aria-label="Close"
              >
                <Image src={`${ASSET}/x-circle.svg`} alt="" width={20} height={20} />
              </button>
            </div>
            <h2 className="text-xl font-extrabold text-ink">{selectedRule.name}</h2>
            <div className="flex items-center gap-2">
              <Image src={`${ASSET}/target.svg`} alt="" width={14} height={14} />
              <p className="text-sm text-[#4b5563]">
                Applied to: <span className="font-bold">{selectedRule.crop}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-sm font-bold uppercase text-ink">Factor Weights</p>
            {selectedRule.weights.map((factor) => (
              <div key={factor.label} className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-[#4b5563]">{factor.label}</span>
                  <span className="font-semibold text-ink">{factor.pct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#f5f6fa]">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${factor.pct}%`, backgroundColor: factor.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-5">
            <p className="text-sm font-bold text-ink">Simulation Preview</p>
            <div className="flex items-start gap-5">
              <div className="flex flex-1 flex-col gap-3">
                <div className="flex flex-col gap-0.5">
                  <p className="text-[10px] uppercase text-[#9ca3af]">Location</p>
                  <p className="text-[13px] font-semibold text-[#4b5563]">
                    {selectedRule.simulation.location}
                  </p>
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="text-[10px] uppercase text-[#9ca3af]">Soil Type</p>
                  <p className="text-[13px] font-semibold text-[#4b5563]">
                    {selectedRule.simulation.soilType}
                  </p>
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="text-[10px] uppercase text-[#9ca3af]">Season</p>
                  <p className="text-[13px] font-semibold text-[#4b5563]">
                    {selectedRule.simulation.season}
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col items-end gap-3">
                <div className="flex flex-col items-center gap-1">
                  <p className="text-[28px] font-extrabold text-[#16a34a]">
                    {selectedRule.simulation.suitability}
                  </p>
                  <p className="text-[10px] uppercase text-[#9ca3af]">Suitable</p>
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <p className="text-[10px] uppercase text-[#9ca3af]">Expected Profit</p>
                  <p className="text-[13px] font-bold text-ink">
                    {selectedRule.simulation.profit}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <Link
              href="/data/ai-rules/approve"
              className="rounded-lg bg-[#16a34a] p-3 text-center text-[15px] font-bold text-white hover:bg-[#16a34a]/90"
            >
              Approve Rule
            </Link>
            <Link
              href="/data/ai-rules/edit-weights"
              className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2 text-center text-sm font-semibold text-[#111827] hover:bg-gray-50"
            >
              Edit Weights
            </Link>
            <Link
              href="/data/ai-rules/simulate"
              className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2 text-center text-sm font-semibold text-[#111827] hover:bg-gray-50"
            >
              Run Simulation
            </Link>
            <Link
              href="/data/ai-rules/compare"
              className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2 text-center text-sm font-semibold text-[#111827] hover:bg-gray-50"
            >
              Compare Model Versions
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
