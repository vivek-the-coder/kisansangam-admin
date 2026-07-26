"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import {
  HubSectionCard,
  StatusBadge,
  HubEmptyState,
} from "@/components/hub/HubPrimitives";

type Tone = "success" | "warn" | "danger" | "info" | "neutral";

export function WorkflowBackBar({
  parentHref,
  parentLabel,
}: {
  parentHref: string;
  parentLabel: string;
}) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <Link
        href={parentHref}
        className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink"
      >
        ← Back to {parentLabel}
      </Link>
    </div>
  );
}

export function QueueWorkflow({
  nodeId,
  columns,
  rows,
  emptyMessage = "No records in this queue.",
  primaryAction,
}: {
  nodeId: string;
  columns: string[];
  rows: Array<Record<string, string>>;
  emptyMessage?: string;
  primaryAction?: { label: string; href: string };
}) {
  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id={nodeId}>
      <HubSectionCard
        title="Queue"
        action={
          primaryAction ? (
            <Link
              href={primaryAction.href}
              className="rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-semibold text-white"
            >
              {primaryAction.label}
            </Link>
          ) : null
        }
      >
        {rows.length === 0 ? (
          <HubEmptyState message={emptyMessage} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-[11px] uppercase text-ink-muted">
                  {columns.map((column) => (
                    <th key={column} className="px-2 py-2 font-semibold">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index} className="border-b border-line/70">
                    {columns.map((column) => {
                      const value = row[column] ?? "—";
                      const isStatus = column.toLowerCase() === "status";
                      const isAction = column.toLowerCase() === "action";
                      return (
                        <td key={column} className="px-2 py-3">
                          {isStatus ? (
                            <StatusBadge
                              label={value}
                              tone={statusTone(value)}
                            />
                          ) : isAction && row.href ? (
                            <Link
                              href={row.href}
                              className="font-semibold text-brand-primary"
                            >
                              {value}
                            </Link>
                          ) : (
                            <span
                              className={
                                isAction
                                  ? "font-semibold text-brand-primary"
                                  : "text-ink"
                              }
                            >
                              {value}
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </HubSectionCard>
    </div>
  );
}

export function DetailWorkflow({
  nodeId,
  sections,
  actions,
}: {
  nodeId: string;
  sections: Array<{ title: string; fields: Array<{ label: string; value: string }> }>;
  actions?: Array<{ label: string; href: string; variant?: "primary" | "ghost" | "danger" }>;
}) {
  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id={nodeId}>
      {sections.map((section) => (
        <HubSectionCard key={section.title} title={section.title}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {section.fields.map((field) => (
              <div key={field.label}>
                <dt className="text-xs font-semibold uppercase text-ink-muted">
                  {field.label}
                </dt>
                <dd className="mt-1 font-medium text-ink">{field.value}</dd>
              </div>
            ))}
          </dl>
        </HubSectionCard>
      ))}
      {actions?.length ? (
        <div className="flex flex-wrap gap-3">
          {actions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                action.variant === "danger"
                  ? "bg-[#d32f2f] text-white"
                  : action.variant === "ghost"
                    ? "border border-line bg-white text-ink"
                    : "bg-brand-primary text-white"
              }`}
            >
              {action.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function FormWorkflow({
  nodeId,
  fields,
  submitLabel,
  cancelHref,
  successHref,
  onSubmitMock,
}: {
  nodeId: string;
  fields: Array<{
    name: string;
    label: string;
    placeholder?: string;
    type?: "text" | "email" | "tel" | "number" | "textarea" | "select";
    options?: string[];
  }>;
  submitLabel: string;
  cancelHref: string;
  successHref: string;
  onSubmitMock?: (values: Record<string, string>) => Promise<void>;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((field) => [field.name, ""])),
  );

  function update(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        await onSubmitMock?.(values);
        router.push(successHref);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to save changes.");
      }
    });
  }

  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id={nodeId}>
      <HubSectionCard title="Details">
        <form onSubmit={handleSubmit} className="flex max-w-2xl flex-col gap-4">
          {fields.map((field) => (
            <label key={field.name} className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-ink">{field.label}</span>
              {field.type === "textarea" ? (
                <textarea
                  className="min-h-[96px] rounded-lg border border-line px-3 py-2 text-sm outline-none"
                  placeholder={field.placeholder}
                  value={values[field.name]}
                  onChange={(e) => update(field.name, e.target.value)}
                />
              ) : field.type === "select" ? (
                <select
                  className="h-11 rounded-lg border border-line px-3 text-sm outline-none"
                  value={values[field.name]}
                  onChange={(e) => update(field.name, e.target.value)}
                >
                  <option value="">Select…</option>
                  {(field.options ?? []).map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type ?? "text"}
                  className="h-11 rounded-lg border border-line px-3 text-sm outline-none"
                  placeholder={field.placeholder}
                  value={values[field.name]}
                  onChange={(e) => update(field.name, e.target.value)}
                />
              )}
            </label>
          ))}
          {error ? <p className="text-sm font-medium text-status-danger">{error}</p> : null}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={pending}
              className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {pending ? "Saving…" : submitLabel}
            </button>
            <Link
              href={cancelHref}
              className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-ink"
            >
              Cancel
            </Link>
          </div>
        </form>
      </HubSectionCard>
    </div>
  );
}

export function ConfirmWorkflow({
  nodeId,
  message,
  confirmLabel,
  cancelHref,
  successHref,
  danger = false,
  onConfirmMock,
}: {
  nodeId: string;
  message: string;
  confirmLabel: string;
  cancelHref: string;
  successHref: string;
  danger?: boolean;
  onConfirmMock?: () => Promise<void>;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id={nodeId}>
      <HubSectionCard title="Confirmation">
        <p className="max-w-xl text-sm text-ink">{message}</p>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            disabled={pending}
            className={`rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-60 ${
              danger ? "bg-[#d32f2f]" : "bg-brand-primary"
            }`}
            onClick={() =>
              startTransition(async () => {
                await onConfirmMock?.();
                router.push(successHref);
              })
            }
          >
            {pending ? "Working…" : confirmLabel}
          </button>
          <Link
            href={cancelHref}
            className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-ink"
          >
            Cancel
          </Link>
        </div>
      </HubSectionCard>
    </div>
  );
}

export function SuccessWorkflow({
  nodeId,
  title,
  message,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  nodeId: string;
  title: string;
  message: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="flex w-full flex-col gap-4 px-6 py-4 font-geist" data-node-id={nodeId}>
      <div className="rounded-2xl border border-line bg-white p-10 shadow-soft">
        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-[#e8f5e9] text-xl font-bold text-[#2e7d32]">
          ✓
        </div>
        <h2 className="text-2xl font-bold text-ink">{title}</h2>
        <p className="mt-2 max-w-lg text-sm text-ink-muted">{message}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white"
          >
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel ? (
            <Link
              href={secondaryHref}
              className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-ink"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function statusTone(value: string): Tone {
  const lower = value.toLowerCase();
  if (/(paid|active|approved|verified|ready|success)/.test(lower)) return "success";
  if (/(pending|requested|draft|expir)/.test(lower)) return "warn";
  if (/(fail|reject|cancel|block)/.test(lower)) return "danger";
  if (/(assign|review|process)/.test(lower)) return "info";
  return "neutral";
}
