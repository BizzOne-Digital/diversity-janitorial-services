"use client";

import type { ComponentProps, ReactNode, Ref } from "react";
import { ChevronDown, CircleAlert } from "lucide-react";
import { cn } from "@/lib/cn";

const controlClass =
  "block w-full rounded-lg border border-[#8a97aa] bg-white px-4 text-base text-ink transition-colors placeholder:text-[#667085] hover:border-navy focus:border-royal focus:outline-2 focus:outline-offset-0 focus:outline-royal aria-invalid:border-danger aria-invalid:focus:outline-danger";

type Shell = { name: string; label: string; error?: string; optional?: boolean; className?: string };

export function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-danger">
      <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
      {children}
    </p>
  );
}

function FieldShell({ name, label, error, optional, className, children }: Shell & { children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block font-semibold text-navy">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      <FieldError id={`${name}-error`}>{error}</FieldError>
    </div>
  );
}

const aria = ({ name, error, optional }: Shell) => ({
  id: name,
  name,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${name}-error` : undefined,
  "aria-required": optional ? undefined : true,
});

export function TextField({ label, error, optional, className, ...input }: Shell & ComponentProps<"input">) {
  const shell = { name: input.name, label, error, optional, className };
  return (
    <FieldShell {...shell}>
      <input type="text" {...input} {...aria(shell)} className={cn(controlClass, "h-[3.25rem]")} />
    </FieldShell>
  );
}

export function TextAreaField({ label, error, optional, className, ...input }: Shell & ComponentProps<"textarea">) {
  const shell = { name: input.name, label, error, optional, className };
  return (
    <FieldShell {...shell}>
      <textarea rows={5} {...input} {...aria(shell)} className={cn(controlClass, "resize-y py-3 leading-relaxed")} />
    </FieldShell>
  );
}

type SelectProps = Shell & ComponentProps<"select"> & {
  options: readonly { value: string; label: string }[];
  placeholder: string;
};

export function SelectField({ label, error, optional, className, options, placeholder, ...input }: SelectProps) {
  const shell = { name: input.name, label, error, optional, className };
  return (
    <FieldShell {...shell}>
      <div className="relative">
        <select {...input} {...aria(shell)} className={cn(controlClass, "h-[3.25rem] cursor-pointer appearance-none truncate pr-11")}>
          <option value="">{placeholder}</option>
          {options.map(({ value, label: text }) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted" />
      </div>
    </FieldShell>
  );
}

/** Hidden from people and assistive technology; only automated form fillers complete it. */
export function Honeypot({ ref }: { ref: Ref<HTMLInputElement> }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input ref={ref} type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
