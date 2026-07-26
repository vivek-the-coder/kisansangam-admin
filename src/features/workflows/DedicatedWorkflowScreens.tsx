"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { WorkflowBackBar } from "@/components/workflow/WorkflowPrimitives";
import {
  FieldLabel,
  SectionCard,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/workflow/FormControls";

const CHECK = "/figma-assets/block-user-confirmation/check.svg";
const ALERT = "/figma-assets/block-user-confirmation/alert-triangle.svg";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "textarea" | "select";
  placeholder?: string;
  options?: string[];
  required?: boolean;
  defaultValue?: string;
};

export type FormScreenConfig = {
  nodeId: string;
  slug: string;
  parentHref: string;
  parentLabel: string;
  breadcrumb: string;
  title: string;
  subtitle: string;
  cardTitle: string;
  fields: FieldDef[];
  submitLabel: string;
  cancelHref?: string;
  successHref: string;
  mutate?: (values: Record<string, string>) => Promise<void>;
};

export type ConfirmScreenConfig = {
  nodeId: string;
  slug: string;
  parentHref: string;
  parentLabel: string;
  breadcrumb: string;
  title: string;
  message: string;
  confirmLabel: string;
  successHref: string;
  danger?: boolean;
  details?: { label: string; value: string }[];
  mutate?: () => Promise<void>;
};

export type SuccessScreenConfig = {
  nodeId: string;
  slug: string;
  parentHref: string;
  parentLabel: string;
  title: string;
  message: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export type DetailScreenConfig = {
  nodeId: string;
  slug: string;
  parentHref: string;
  parentLabel: string;
  breadcrumb: string;
  title: string;
  subtitle?: string;
  sections: { title: string; fields: { label: string; value: string }[] }[];
  actions?: { label: string; href: string; variant?: "primary" | "ghost" | "danger" }[];
};

export type QueueScreenConfig = {
  nodeId: string;
  slug: string;
  parentHref: string;
  parentLabel: string;
  breadcrumb: string;
  title: string;
  subtitle?: string;
  columns: string[];
  rows: (Record<string, string> & { href?: string })[];
  actionColumn?: string;
};

function PageChrome({
  nodeId,
  slug,
  parentHref,
  parentLabel,
  breadcrumb,
  title,
  subtitle,
  children,
  hasFooter,
}: {
  nodeId: string;
  slug: string;
  parentHref: string;
  parentLabel: string;
  breadcrumb: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  hasFooter?: boolean;
}) {
  return (
    <div
      className={`flex w-full flex-col gap-4 p-4 font-geist sm:gap-6 sm:p-6 lg:p-8 ${hasFooter ? "pb-28" : ""}`}
      data-node-id={nodeId}
      data-name={slug}
    >
      <WorkflowBackBar parentHref={parentHref} parentLabel={parentLabel} />
      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium text-[#6b7280]">{breadcrumb}</p>
        <h1 className="text-[28px] font-bold text-[#1f2937]">{title}</h1>
        {subtitle ? <p className="text-sm text-[#4b5563]">{subtitle}</p> : null}
      </div>
      {children}
    </div>
  );
}

function BottomBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 flex items-center justify-end gap-3 border-t border-[#e5e7eb] bg-white px-4 py-3 sm:px-8 sm:py-4 lg:left-[240px]">
      {children}
    </div>
  );
}

function Btn({
  href,
  onClick,
  disabled,
  variant = "primary",
  children,
  type = "button",
}: {
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "ghost" | "danger";
  children: React.ReactNode;
  type?: "button" | "submit";
}) {
  const styles =
    variant === "primary"
      ? "bg-[#059669] text-white hover:bg-[#047857]"
      : variant === "danger"
        ? "bg-[#dc2626] text-white hover:bg-[#b91c1c]"
        : "border border-[#e5e7eb] bg-white text-[#374151] hover:bg-[#f9fafb]";
  const cls = `inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold transition disabled:opacity-60 ${styles}`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}

export function DedicatedFormScreen({ config }: { config: FormScreenConfig }) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(config.fields.map((f) => [f.name, f.defaultValue ?? f.options?.[0] ?? ""])),
  );
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        await config.mutate?.(values);
        router.push(config.successHref);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to save.");
      }
    });
  }

  return (
    <PageChrome
      nodeId={config.nodeId}
      slug={config.slug}
      parentHref={config.parentHref}
      parentLabel={config.parentLabel}
      breadcrumb={config.breadcrumb}
      title={config.title}
      subtitle={config.subtitle}
      hasFooter
    >
      <form id={`form-${config.slug}`} onSubmit={onSubmit} className="max-w-3xl">
        <SectionCard title={config.cardTitle}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {config.fields.map((field) => (
              <div
                key={field.name}
                className={field.type === "textarea" ? "md:col-span-2" : undefined}
              >
                <FieldLabel required={field.required !== false}>{field.label}</FieldLabel>
                {field.type === "textarea" ? (
                  <TextArea
                    value={values[field.name] ?? ""}
                    placeholder={field.placeholder}
                    onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                  />
                ) : field.type === "select" ? (
                  <SelectInput
                    value={values[field.name] ?? ""}
                    onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                  >
                    {(field.options ?? []).map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </SelectInput>
                ) : (
                  <TextInput
                    type={field.type ?? "text"}
                    value={values[field.name] ?? ""}
                    placeholder={field.placeholder}
                    onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                  />
                )}
              </div>
            ))}
          </div>
          {error ? <p className="mt-4 text-sm text-[#dc2626]">{error}</p> : null}
        </SectionCard>
      </form>
      <BottomBar>
        <Btn href={config.cancelHref ?? config.parentHref} variant="ghost">
          Cancel
        </Btn>
        <button
          type="submit"
          form={`form-${config.slug}`}
          disabled={pending}
          className="inline-flex h-11 items-center justify-center rounded-lg bg-[#059669] px-5 text-sm font-semibold text-white transition hover:bg-[#047857] disabled:opacity-60"
        >
          {pending ? "Saving…" : config.submitLabel}
        </button>
      </BottomBar>
    </PageChrome>
  );
}

export function DedicatedConfirmScreen({ config }: { config: ConfirmScreenConfig }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onConfirm() {
    setError(null);
    startTransition(async () => {
      try {
        await config.mutate?.();
        router.push(config.successHref);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to continue.");
      }
    });
  }

  return (
    <PageChrome
      nodeId={config.nodeId}
      slug={config.slug}
      parentHref={config.parentHref}
      parentLabel={config.parentLabel}
      breadcrumb={config.breadcrumb}
      title={config.title}
    >
      <div
        className={`flex max-w-3xl items-start gap-4 rounded-xl border p-5 ${
          config.danger
            ? "border-[#f5c6cb] bg-[#fdecea]"
            : "border-[#a7f3d0] bg-[#ecfdf5]"
        }`}
      >
        <span
          className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
            config.danger ? "bg-[#f8d7da]" : "bg-[#d1fae5]"
          }`}
        >
          <span className="relative block size-5">
            <Image src={config.danger ? ALERT : CHECK} alt="" fill className="object-contain" />
          </span>
        </span>
        <div className="flex-1">
          <p
            className={`text-sm font-bold ${config.danger ? "text-[#dc2626]" : "text-[#047857]"}`}
          >
            {config.title}
          </p>
          <p className="mt-1 text-sm text-[#4b5563]">{config.message}</p>
          {config.details?.length ? (
            <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {config.details.map((d) => (
                <div key={d.label} className="rounded-lg bg-white/70 px-3 py-2">
                  <dt className="text-xs text-[#6b7280]">{d.label}</dt>
                  <dd className="text-sm font-semibold text-[#1f2937]">{d.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {error ? <p className="mt-3 text-sm text-[#dc2626]">{error}</p> : null}
          <div className="mt-5 flex flex-wrap gap-3">
            <Btn href={config.parentHref} variant="ghost">
              Cancel
            </Btn>
            <Btn
              onClick={onConfirm}
              disabled={pending}
              variant={config.danger ? "danger" : "primary"}
            >
              {pending ? "Working…" : config.confirmLabel}
            </Btn>
          </div>
        </div>
      </div>
    </PageChrome>
  );
}

export function DedicatedSuccessScreen({ config }: { config: SuccessScreenConfig }) {
  return (
    <PageChrome
      nodeId={config.nodeId}
      slug={config.slug}
      parentHref={config.parentHref}
      parentLabel={config.parentLabel}
      breadcrumb={`${config.parentLabel} > Success`}
      title={config.title}
    >
      <div className="flex max-w-xl flex-col items-center rounded-xl border border-[#e5e7eb] bg-white px-8 py-12 text-center shadow-[0_4px_6px_rgba(0,0,0,0.03)]">
        <span className="mb-4 flex size-14 items-center justify-center rounded-full bg-[#d1fae5]">
          <span className="relative block size-7">
            <Image src={CHECK} alt="" fill className="object-contain" />
          </span>
        </span>
        <h2 className="text-xl font-bold text-[#1f2937]">{config.title}</h2>
        <p className="mt-2 text-sm text-[#4b5563]">{config.message}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Btn href={config.primaryHref} variant="primary">
            {config.primaryLabel}
          </Btn>
          {config.secondaryHref && config.secondaryLabel ? (
            <Btn href={config.secondaryHref} variant="ghost">
              {config.secondaryLabel}
            </Btn>
          ) : null}
        </div>
      </div>
    </PageChrome>
  );
}

export function DedicatedDetailScreen({ config }: { config: DetailScreenConfig }) {
  return (
    <PageChrome
      nodeId={config.nodeId}
      slug={config.slug}
      parentHref={config.parentHref}
      parentLabel={config.parentLabel}
      breadcrumb={config.breadcrumb}
      title={config.title}
      subtitle={config.subtitle}
    >
      <div className="grid max-w-4xl grid-cols-1 gap-5">
        {config.sections.map((section) => (
          <SectionCard key={section.title} title={section.title}>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {section.fields.map((f) => (
                <div key={f.label} className="rounded-lg bg-[#f9fafb] px-3 py-2.5">
                  <dt className="text-xs text-[#6b7280]">{f.label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[#1f2937]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </SectionCard>
        ))}
        {config.actions?.length ? (
          <div className="flex flex-wrap gap-3">
            {config.actions.map((a) => (
              <Btn
                key={a.label}
                href={a.href}
                variant={
                  a.variant === "ghost" ? "ghost" : a.variant === "danger" ? "danger" : "primary"
                }
              >
                {a.label}
              </Btn>
            ))}
          </div>
        ) : null}
      </div>
    </PageChrome>
  );
}

export function DedicatedQueueScreen({ config }: { config: QueueScreenConfig }) {
  const actionCol = config.actionColumn ?? "Action";
  return (
    <PageChrome
      nodeId={config.nodeId}
      slug={config.slug}
      parentHref={config.parentHref}
      parentLabel={config.parentLabel}
      breadcrumb={config.breadcrumb}
      title={config.title}
      subtitle={config.subtitle}
    >
      <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-[0_4px_6px_rgba(0,0,0,0.03)]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#e5e7eb] bg-[#f9fafb] text-xs font-semibold uppercase tracking-wide text-[#6b7280]">
            <tr>
              {config.columns.map((c) => (
                <th key={c} className="px-4 py-3">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {config.rows.map((row, i) => (
              <tr key={i} className="border-b border-[#f3f4f6] last:border-0">
                {config.columns.map((c) => (
                  <td key={c} className="px-4 py-3 text-[#1f2937]">
                    {c === actionCol && row.href ? (
                      <Link
                        href={row.href}
                        className="font-semibold text-[#059669] hover:underline"
                      >
                        {row[c] ?? "Open"}
                      </Link>
                    ) : (
                      (row[c] ?? "—")
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageChrome>
  );
}
