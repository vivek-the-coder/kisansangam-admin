"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import { StatusBadge } from "@/components/hub/HubPrimitives";

const ASSET = "/figma-assets/market-prices-management";

const ICON = {
  download: `${ASSET}/icon-02.svg`,
  plus: `${ASSET}/icon-16.svg`,
  zap: `${ASSET}/icon-03.svg`,
  clock: `${ASSET}/icon-09.svg`,
  search: `${ASSET}/icon-14.svg`,
  mapPin: `${ASSET}/icon-15.svg`,
  leaf: `${ASSET}/icon-12.svg`,
  liveDot: `${ASSET}/icon-13.svg`,
  arrowUp: `${ASSET}/icon-19.svg`,
  arrowDown: `${ASSET}/icon-06.svg`,
  trendingUp: `${ASSET}/icon-05.svg`,
};

function RefreshCwIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M13.6 5.33a5.33 5.33 0 0 0-9.87-1.6M2.4 10.67a5.33 5.33 0 0 0 9.87 1.6M13.6 2.67v2.66h-2.67M2.4 13.33v-2.66h2.67"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BellIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M8 1.667c-2.21 0-4 1.79-4 4v2.667L2.667 10h10.666L12 8.334V5.667c0-2.21-1.79-4-4-4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M6.667 12.667a1.333 1.333 0 0 0 2.666 0" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CheckCircleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 8.2 7.2 9.9 10.5 6.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function EditIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M10 3.33 12.67 6M14.12 4.54a1.87 1.87 0 0 0-2.65-2.65L2.56 10.78a1.5 1.5 0 0 0-.34.55l-.88 2.9a.3.3 0 0 0 .38.38l2.9-.88a1.5 1.5 0 0 0 .55-.34l9-9Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoreHorizontalIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden>
      <circle cx="4" cy="10" r="1.3" fill="currentColor" />
      <circle cx="10" cy="10" r="1.3" fill="currentColor" />
      <circle cx="16" cy="10" r="1.3" fill="currentColor" />
    </svg>
  );
}

type FilterTab =
  | "Live Prices"
  | "High Demand"
  | "Price Increase"
  | "Price Drop"
  | "Manual Updates"
  | "Sync Issues";

type PriceRecord = {
  crop: string;
  mandi: string;
  district: string;
  price: string;
  changePercent: number | null;
  demand: "High" | "Medium";
  lastSync: string;
  source: "API" | "Manual";
  actionLabel: "View" | "Edit";
  currentPrice: string;
  highestPrice: string;
  lowestPrice: string;
  changeLabel: string;
  demandForecast: string;
  nearbyMandis: { name: string; price: string }[];
  alertsSent: number;
  sourceIntegrity: string;
  chart: number[];
};

const MOCK_PRICES: PriceRecord[] = [
  {
    crop: "Cotton",
    mandi: "Anand Mandi",
    district: "Anand",
    price: "₹7,250/q",
    changePercent: 4,
    demand: "High",
    lastSync: "10 min ago",
    source: "API",
    actionLabel: "View",
    currentPrice: "₹7,250",
    highestPrice: "₹7,400",
    lowestPrice: "₹6,800",
    changeLabel: "+4% increase in last 7 days",
    demandForecast: "High — expected to remain stable",
    nearbyMandis: [
      { name: "Nadiad", price: "₹7,100" },
      { name: "Borsad", price: "₹7,050" },
    ],
    alertsSent: 24,
    sourceIntegrity: "AgMarknet API verified — Sync 10m ago",
    chart: [6800, 6900, 6950, 7050, 7100, 7180, 7250],
  },
  {
    crop: "Tomato",
    mandi: "Vadodara Mandi",
    district: "Vadodara",
    price: "₹568/q",
    changePercent: -2,
    demand: "Medium",
    lastSync: "15 min ago",
    source: "API",
    actionLabel: "View",
    currentPrice: "₹568",
    highestPrice: "₹610",
    lowestPrice: "₹540",
    changeLabel: "-2% drop in last 7 days",
    demandForecast: "Medium — likely to stabilize",
    nearbyMandis: [
      { name: "Anand", price: "₹580" },
      { name: "Nadiad", price: "₹575" },
    ],
    alertsSent: 12,
    sourceIntegrity: "AgMarknet API verified — Sync 15m ago",
    chart: [610, 600, 590, 580, 575, 570, 568],
  },
  {
    crop: "Groundnut",
    mandi: "Nadiad Mandi",
    district: "Nadiad",
    price: "₹6,150/q",
    changePercent: 1.8,
    demand: "High",
    lastSync: "20 min ago",
    source: "API",
    actionLabel: "View",
    currentPrice: "₹6,150",
    highestPrice: "₹6,220",
    lowestPrice: "₹5,980",
    changeLabel: "+1.8% increase in last 7 days",
    demandForecast: "High — steady festive-season demand",
    nearbyMandis: [
      { name: "Anand", price: "₹6,080" },
      { name: "Borsad", price: "₹6,040" },
    ],
    alertsSent: 18,
    sourceIntegrity: "AgMarknet API verified — Sync 20m ago",
    chart: [5980, 6020, 6060, 6090, 6110, 6130, 6150],
  },
  {
    crop: "Maize",
    mandi: "Borsad Mandi",
    district: "Anand",
    price: "₹2,050/q",
    changePercent: null,
    demand: "Medium",
    lastSync: "30 min ago",
    source: "Manual",
    actionLabel: "Edit",
    currentPrice: "₹2,050",
    highestPrice: "₹2,080",
    lowestPrice: "₹2,020",
    changeLabel: "Stable over last 7 days",
    demandForecast: "Medium — flat demand this week",
    nearbyMandis: [
      { name: "Anand", price: "₹2,040" },
      { name: "Nadiad", price: "₹2,060" },
    ],
    alertsSent: 6,
    sourceIntegrity: "Manually updated — verify before next sync",
    chart: [2040, 2045, 2050, 2048, 2052, 2050, 2050],
  },
];

const FILTER_TABS: FilterTab[] = [
  "Live Prices",
  "High Demand",
  "Price Increase",
  "Price Drop",
  "Manual Updates",
  "Sync Issues",
];

function StatCard({
  label,
  value,
  iconSrc,
  liveBadge,
}: {
  label: string;
  value: string;
  iconSrc?: React.ReactNode;
  liveBadge?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-xl border border-line bg-white p-5">
      <div className="flex items-center justify-between">
        <div className="flex size-10 items-center justify-center rounded-lg bg-[#f9fafb]">
          {iconSrc}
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
        <p className="text-[13px] text-ink-muted">{label}</p>
        <p className="text-2xl font-bold text-ink">{value}</p>
      </div>
    </div>
  );
}

function ChangeIndicator({ percent }: { percent: number | null }) {
  if (percent === null) {
    return <span className="text-sm font-semibold text-ink-muted">Stable</span>;
  }
  const isUp = percent > 0;
  return (
    <span
      className={`flex items-center gap-1 text-sm font-semibold ${
        isUp ? "text-brand-primary" : "text-[#ef4444]"
      }`}
    >
      <span className="relative block size-3">
        <Image src={isUp ? ICON.arrowUp : ICON.arrowDown} alt="" fill className="object-contain" />
      </span>
      {isUp ? "+" : ""}
      {percent}%
    </span>
  );
}

function Sparkline({ points }: { points: number[] }) {
  const width = 560;
  const height = 100;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const coords = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-[120px] w-full" preserveAspectRatio="none">
      <polyline points={coords} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MarketPricesManagementScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("Live Prices");
  const [chartRange, setChartRange] = useState<"7 Days" | "30 Days">("7 Days");
  const [selectedPrice, setSelectedPrice] = useState<PriceRecord>(MOCK_PRICES[0]!);

  const filteredPrices = useMemo(() => {
    let filtered = MOCK_PRICES;

    if (activeFilter === "High Demand") {
      filtered = filtered.filter((p) => p.demand === "High");
    } else if (activeFilter === "Price Increase") {
      filtered = filtered.filter((p) => (p.changePercent ?? 0) > 0);
    } else if (activeFilter === "Price Drop") {
      filtered = filtered.filter((p) => (p.changePercent ?? 0) < 0);
    } else if (activeFilter === "Manual Updates") {
      filtered = filtered.filter((p) => p.source === "Manual");
    } else if (activeFilter === "Sync Issues") {
      filtered = filtered.filter((p) => p.changePercent === null);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter(
        (p) =>
          p.crop.toLowerCase().includes(q) ||
          p.mandi.toLowerCase().includes(q) ||
          p.district.toLowerCase().includes(q),
      );
    }

    return filtered;
  }, [searchQuery, activeFilter]);

  return (
    <div className="flex h-full w-full font-geist">
      {/* Main Content */}
      <div className="flex flex-1 flex-col gap-6 overflow-auto p-8" data-node-id="1:4220">
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            <span className="relative block size-4">
              <Image src={ICON.download} alt="" fill className="object-contain" />
            </span>
            Export
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            <span className="relative block size-4">
              <Image src={ICON.plus} alt="" fill className="object-contain" />
            </span>
            Add Manual Price
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary/90"
          >
            <RefreshCwIcon className="size-4" />
            Sync Prices
          </button>
        </div>

        {/* Search */}
        <div className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3">
          <span className="relative block size-[18px]">
            <Image src={ICON.search} alt="" fill className="object-contain" />
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search crop, mandi, district…"
            className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-[#9ca3af]"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-5">
          <StatCard
            label="Live Mandis"
            value="48"
            iconSrc={
              <span className="relative block size-5">
                <Image src={ICON.mapPin} alt="" fill className="object-contain" />
              </span>
            }
          />
          <StatCard
            label="Crops Tracked"
            value="32"
            iconSrc={
              <span className="relative block size-5">
                <Image src={ICON.leaf} alt="" fill className="object-contain" />
              </span>
            }
          />
          <StatCard
            label="Last Sync"
            value="10 min ago"
            liveBadge
            iconSrc={<RefreshCwIcon className="size-5 text-ink-muted" />}
          />
          <StatCard
            label="Price Alerts Generated"
            value="186"
            iconSrc={<BellIcon className="size-5 text-ink-muted" />}
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-6 border-b border-line">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`border-b-2 px-1 py-3 text-sm font-medium transition-colors ${
                activeFilter === tab
                  ? "border-brand-primary font-semibold text-brand-primary"
                  : "border-transparent text-ink-muted hover:text-ink"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f9fafb]">
              <tr className="border-b border-line text-xs font-medium uppercase text-ink-muted">
                <th className="px-6 py-3">Crop</th>
                <th className="px-4 py-3">Mandi</th>
                <th className="px-4 py-3">District</th>
                <th className="px-4 py-3">Current Price</th>
                <th className="px-4 py-3">Change</th>
                <th className="px-4 py-3">Demand</th>
                <th className="px-4 py-3">Last Sync</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPrices.map((row) => (
                <tr
                  key={row.crop}
                  className={`cursor-pointer border-b border-line/70 transition-colors hover:bg-gray-50 ${
                    selectedPrice.crop === row.crop ? "bg-green-50/30" : ""
                  }`}
                  onClick={() => setSelectedPrice(row)}
                >
                  <td className="px-6 py-4 font-semibold text-ink">{row.crop}</td>
                  <td className="px-4 py-4 text-ink-muted">{row.mandi}</td>
                  <td className="px-4 py-4 text-ink-muted">{row.district}</td>
                  <td className="px-4 py-4 font-semibold text-ink">{row.price}</td>
                  <td className="px-4 py-4">
                    <ChangeIndicator percent={row.changePercent} />
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge
                      label={row.demand}
                      tone={row.demand === "High" ? "success" : "warn"}
                    />
                  </td>
                  <td className="px-4 py-4 text-xs text-ink-muted">{row.lastSync}</td>
                  <td className="px-4 py-4">
                    <StatusBadge
                      label={row.source}
                      tone={row.source === "API" ? "info" : "neutral"}
                    />
                  </td>
                  <td className="px-4 py-4 text-center">
                    <Link
                      href={
                        row.actionLabel === "Edit"
                          ? "/data/market-prices/edit"
                          : "/data/market-prices/history"
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="font-semibold text-[#3b82f6] hover:underline"
                    >
                      {row.actionLabel}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Price Trend Chart */}
        <div className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <p className="text-base font-bold text-ink">
                Price Trend: {selectedPrice.crop} ({selectedPrice.mandi})
              </p>
              <div className="flex gap-4 text-[13px] text-ink-muted">
                <p>
                  Current: <span className="font-bold text-brand-primary">{selectedPrice.currentPrice}</span>
                </p>
                <p>
                  Highest: <span className="font-semibold text-ink">{selectedPrice.highestPrice}</span>
                </p>
                <p>
                  Lowest: <span className="font-semibold text-ink">{selectedPrice.lowestPrice}</span>
                </p>
              </div>
            </div>
            <div className="flex gap-1 rounded-lg bg-[#f9fafb] p-1">
              {(["7 Days", "30 Days"] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setChartRange(range)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    chartRange === range ? "bg-white text-ink shadow-sm" : "text-ink-muted"
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <Sparkline points={selectedPrice.chart} />
          <div className="flex items-center justify-between text-[11px] text-[#9ca3af]">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Today</span>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex w-[360px] flex-col gap-8 overflow-auto border-l border-line bg-white p-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink">Price Detail</h2>
          <button
            type="button"
            className="flex items-center justify-center rounded-lg bg-[#f9fafb] p-2 text-ink-muted hover:bg-gray-100"
          >
            <MoreHorizontalIcon className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-ink-muted">
              {selectedPrice.crop} • {selectedPrice.mandi}
            </p>
            <div className="flex items-baseline gap-3">
              <p className="text-[32px] font-bold text-ink">{selectedPrice.currentPrice}</p>
              <p className="text-base font-semibold text-ink-muted">/quintal</p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="relative block size-4">
                <Image src={ICON.trendingUp} alt="" fill className="object-contain" />
              </span>
              <p className="text-sm font-semibold text-brand-primary">{selectedPrice.changeLabel}</p>
            </div>
          </div>

          <div className="h-px w-full bg-line" />

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-bold uppercase text-[#9ca3af]">Demand Forecast</p>
              <p className="text-[15px] font-medium text-ink">{selectedPrice.demandForecast}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-bold uppercase text-[#9ca3af]">Nearby Mandis</p>
              <div className="flex gap-2">
                {selectedPrice.nearbyMandis.map((m) => (
                  <span
                    key={m.name}
                    className="rounded-md bg-[#f9fafb] px-2.5 py-1.5 text-[13px] font-medium text-ink-muted"
                  >
                    {m.name}: {m.price}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-bold uppercase text-[#9ca3af]">Alert Status</p>
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="size-4 text-brand-primary" />
                <p className="text-sm text-ink">Price alert sent to {selectedPrice.alertsSent} farmers</p>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-bold uppercase text-[#9ca3af]">Source Integrity</p>
              <p className="text-[13px] text-ink-muted">{selectedPrice.sourceIntegrity}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-primary/90"
          >
            <RefreshCwIcon className="size-4" />
            Sync Now
          </button>
          <Link
            href="/data/market-prices/edit"
            className="flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            <EditIcon className="size-4" />
            Edit Price
          </Link>
          <Link
            href="/data/market-prices/generate-alert"
            className="flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            <span className="relative block size-4">
              <Image src={ICON.zap} alt="" fill className="object-contain" />
            </span>
            Generate Price Alert
          </Link>
          <Link
            href="/data/market-prices/history"
            className="flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:bg-gray-50"
          >
            <span className="relative block size-4">
              <Image src={ICON.clock} alt="" fill className="object-contain" />
            </span>
            View History
          </Link>
        </div>
      </div>
    </div>
  );
}
