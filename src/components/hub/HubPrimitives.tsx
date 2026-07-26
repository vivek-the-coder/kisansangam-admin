import Image from "next/image";

const SHELL_ASSET = "/figma-assets/admin-overview-dashboard";

export function StatusBadge({
  label,
  tone,
}: {
  label: string;
  tone: "success" | "warn" | "danger" | "info" | "neutral";
}) {
  const tones = {
    success: "bg-[#e8f5e9] text-[#2e7d32]",
    warn: "bg-[#fff3e0] text-[#ef6c00]",
    danger: "bg-[#ffebee] text-[#d32f2f]",
    info: "bg-[#e3f2fd] text-[#1565c0]",
    neutral: "bg-[#f1f5f0] text-[#5f675e]",
  } as const;

  return (
    <span
      className={`inline-flex rounded px-2 py-0.5 text-[11px] font-bold whitespace-nowrap ${tones[tone]}`}
    >
      {label}
    </span>
  );
}

export function HubMetricCard({
  label,
  value,
  hint,
  accent = "#1b5e20",
  iconSrc,
}: {
  label: string;
  value: string;
  hint?: string;
  accent?: string;
  iconSrc?: string;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card">
      <div className="flex min-h-[100px] flex-1 items-stretch">
        <div className="w-1 shrink-0 self-stretch" style={{ backgroundColor: accent }} />
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-semibold uppercase text-ink-muted">{label}</p>
            {iconSrc ? (
              <span className="relative block size-5 shrink-0">
                <Image src={iconSrc} alt="" fill className="object-contain" />
              </span>
            ) : null}
          </div>
          <p className="text-2xl font-bold text-ink">{value}</p>
          {hint ? (
            <p className="text-xs font-semibold text-brand-accent">{hint}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function HubSectionCard({
  title,
  action,
  children,
  className = "",
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-2xl border border-line bg-white p-6 shadow-soft ${className}`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-ink">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function HubEmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-[160px] items-center justify-center rounded-xl border border-dashed border-line bg-brand-page px-6 text-sm font-medium text-ink-muted">
      {message}
    </div>
  );
}

export function HubLoadingState({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex min-h-[200px] items-center justify-center text-sm font-medium text-ink-muted">
      {label}
    </div>
  );
}

export function HubErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-[#ffcdd2] bg-[#ffebee] px-4 py-3 text-sm font-medium text-[#c62828]">
      {message}
    </div>
  );
}

export function FigmaIcon({
  src,
  size = 16,
  className = "",
}: {
  src: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-block shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <Image src={src} alt="" fill className="object-contain" />
    </span>
  );
}

export function HubTableFilter({
  value,
  onChange,
  placeholder = "Search…",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full max-w-xs rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-brand-primary"
    />
  );
}

export { SHELL_ASSET };
