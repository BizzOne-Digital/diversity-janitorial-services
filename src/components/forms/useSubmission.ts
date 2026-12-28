"use client";

import { useEffect, useRef, useState } from "react";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { siteConfig } from "@/config/site";
import type { SubmissionMeta, SubmissionResponse } from "@/lib/validation/shared";

type Status = { state: "idle" | "pending" | "success" } | { state: "error"; message: string };

function newId() {
  // randomUUID only exists on HTTPS and localhost.
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const hex = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function useSubmission<T extends FieldValues>(endpoint: string, setError: UseFormSetError<T>) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const startedAt = useRef(0);
  const submissionId = useRef<string | null>(null);
  const inFlight = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = performance.now();
  }, []);

  async function submit(values: T) {
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus({ state: "pending" });
    // The same id is kept across retries, so a retry does not send a second email.
    submissionId.current ??= newId();
    const meta: SubmissionMeta = {
      submissionId: submissionId.current,
      elapsedMs: Math.round(performance.now() - startedAt.current),
      website: honeypotRef.current?.value ?? "",
    };
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, ...meta }),
        signal: AbortSignal.timeout(25_000),
      });
      const result = (await response.json()) as SubmissionResponse;
      if (result.ok) {
        submissionId.current = null;
        setStatus({ state: "success" });
        return;
      }
      for (const [field, message] of Object.entries(result.fieldErrors ?? {})) {
        setError(field as Path<T>, { type: "server", message });
      }
      setStatus({ state: "error", message: result.message });
    } catch {
      setStatus({
        state: "error",
        message: `We could not reach the server. Check your connection and try again, or call ${siteConfig.phone.display}.`,
      });
    } finally {
      inFlight.current = false;
    }
  }

  function restart() {
    startedAt.current = performance.now();
    setStatus({ state: "idle" });
  }

  return { status, submit, restart, honeypotRef };
}
