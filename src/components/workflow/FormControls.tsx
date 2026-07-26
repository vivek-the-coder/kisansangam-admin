"use client";

import Image from "next/image";
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const CHEVRON = "/figma-assets/add-employee-form/chevron-down.svg";

export function FieldLabel({
  children,
  required,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="mb-1.5 block text-[13px] font-semibold text-[#374151]">
      {children}
      {required ? <span className="text-[#dc2626]">*</span> : null}
    </label>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-[#e5e7eb] bg-white px-3 py-2.5 text-sm text-[#1f2937] outline-none placeholder:text-[#9ca3af] focus:border-[#059669] ${props.className ?? ""}`}
    />
  );
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`min-h-[96px] w-full resize-y rounded-lg border border-[#e5e7eb] bg-white px-3 py-2.5 text-sm text-[#1f2937] outline-none placeholder:text-[#9ca3af] focus:border-[#059669] ${props.className ?? ""}`}
    />
  );
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...props}
        className={`w-full appearance-none rounded-lg border border-[#e5e7eb] bg-white px-3 py-2.5 pr-9 text-sm text-[#1f2937] outline-none focus:border-[#059669] ${props.className ?? ""}`}
      />
      <span className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2">
        <Image src={CHEVRON} alt="" fill className="object-contain" />
      </span>
    </div>
  );
}

export function SectionCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-[0_4px_6px_rgba(0,0,0,0.03)]">
      <div className="mb-4 flex items-center gap-2">
        {icon ? (
          <span className="relative block size-5">
            <Image src={icon} alt="" fill className="object-contain" />
          </span>
        ) : null}
        <h2 className="text-base font-bold text-[#1f2937]">{title}</h2>
      </div>
      {children}
    </section>
  );
}
