"use client";

import { useEffect, useRef } from "react";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";

export function SubmitButton({ pending, children }: { pending: boolean; children: string }) {
  return (
    <button
      type="submit"
      aria-disabled={pending}
      className={buttonClass("primary", "w-full cursor-pointer aria-disabled:cursor-progress aria-disabled:opacity-75 sm:w-auto sm:min-w-52")}
    >
      {pending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
      {pending ? "Sending" : children}
    </button>
  );
}

export function FormError({ message }: { message?: string }) {
  return (
    <div role="alert">
      {message && (
        <p className="flex items-start gap-3 rounded-lg border border-danger/30 bg-[#fef3f2] p-4 font-medium text-danger">
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
          {message}
        </p>
      )}
    </div>
  );
}

type SuccessProps = { title: string; text: string; action: string; onRestart: () => void };

export function FormSuccess({ title, text, action, onRestart }: SuccessProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="self-start rounded-2xl bg-sky p-8 outline-none sm:p-12">
      <CircleCheck aria-hidden strokeWidth={1.6} className="size-14 text-royal" />
      <h2 className="mt-5 text-3xl">{title}</h2>
      <p className="mt-3 max-w-lg text-lg leading-relaxed">{text}</p>
      <button type="button" onClick={onRestart} className={buttonClass("outline", "mt-7 cursor-pointer")}>
        {action}
      </button>
    </div>
  );
}
