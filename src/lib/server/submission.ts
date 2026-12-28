import "server-only";
import { createHash } from "node:crypto";
import { after } from "next/server";
import { z } from "zod";
import { siteConfig } from "@/config/site";
import { submissionMetaSchema, type SubmissionResponse } from "@/lib/validation/shared";
import { clientIp, createLimiter } from "./rate-limit";

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_MS = 2500;
const MAX_TRACKED_SENDS = 1000;
const DUPLICATE_WINDOW_MS = 10 * 60_000;

const callUs = `Please call ${siteConfig.phone.display} and we will help you directly.`;

function reply(status: number, body: SubmissionResponse, headers?: HeadersInit) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

const fail = (status: number, message: string, headers?: HeadersInit) => reply(status, { ok: false, message }, headers);

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

async function readJson(request: Request): Promise<unknown> {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return undefined;
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

/** Remembers recent sends, so a double click, retry or refresh does not email the business twice. */
function createDuplicateGuard() {
  const sends = new Map<string, { result: Promise<void>; expiresAt: number }>();
  return function sendOnce(keys: string[], send: () => Promise<void>) {
    const now = Date.now();
    for (const [key, entry] of sends) if (entry.expiresAt <= now) sends.delete(key);
    const known = keys.map((key) => sends.get(key)).find(Boolean);
    if (known) return { result: known.result, isNew: false };

    if (sends.size >= MAX_TRACKED_SENDS) sends.clear();
    const result = send();
    for (const key of keys) sends.set(key, { result, expiresAt: now + DUPLICATE_WINDOW_MS });
    // A failed send must be possible to retry.
    result.catch(() => keys.forEach((key) => sends.delete(key)));
    return { result, isNew: true };
  };
}

type Options<S extends z.ZodType<Record<string, unknown>>> = {
  name: string;
  schema: S;
  /** Emails the lead to the business. The visitor sees success only if this resolves. */
  notify: (data: z.output<S>) => Promise<void>;
  /** Optional email to the customer, sent after the response. Its failure does not affect the lead. */
  acknowledge?: (data: z.output<S>) => Promise<void>;
};

const reason = (error: unknown) => {
  const code = (error as { code?: string } | undefined)?.code;
  return code ?? (error instanceof Error ? error.message : "unknown error");
};

/** Shared pipeline: origin, burst limit, validation, spam, hourly limit, duplicates, email. Nothing is stored. */
export function createSubmissionHandler<S extends z.ZodType<Record<string, unknown>>>({
  name,
  schema,
  notify,
  acknowledge,
}: Options<S>) {
  const attempts = createLimiter(10, 60_000);
  const accepted = createLimiter(5, 3_600_000);
  const sendOnce = createDuplicateGuard();

  return async function POST(request: Request) {
    if (!isSameOrigin(request)) return fail(403, "This request was blocked.");

    try {
      const ip = clientIp(request);
      if (attempts.isFull(ip)) {
        return fail(429, `Too many attempts. Wait a minute and try again. ${callUs}`, { "Retry-After": "60" });
      }
      attempts.add(ip);

      const body = await readJson(request);
      const meta = submissionMetaSchema.safeParse(body);
      if (!meta.success) return fail(400, "We could not read that request. Refresh the page and try again.");

      if (meta.data.website !== "" || meta.data.elapsedMs < MIN_FILL_MS) {
        return fail(400, `We could not accept that submission. Wait a few seconds and try again. ${callUs}`);
      }

      const parsed = schema.safeParse(body);
      if (!parsed.success) {
        const fieldErrors: Record<string, string> = {};
        for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
        return reply(422, { ok: false, message: "Please check the highlighted fields.", fieldErrors });
      }

      const { submissionId } = meta.data;
      const fingerprint = createHash("sha256").update(JSON.stringify(parsed.data)).digest("hex");

      if (accepted.isFull(ip)) {
        return fail(429, `You have reached the limit for online requests this hour. ${callUs}`, { "Retry-After": "3600" });
      }

      const { result, isNew } = sendOnce([submissionId, fingerprint], () => notify(parsed.data));
      await result;
      if (!isNew) return reply(200, { ok: true });
      accepted.add(ip);

      if (acknowledge) {
        after(() =>
          acknowledge(parsed.data).catch((error) => {
            console.error(`[${name}] acknowledgment email failed:`, reason(error));
          }),
        );
      }
      return reply(201, { ok: true });
    } catch (error) {
      console.error(`[${name}] lead email failed:`, reason(error));
      return fail(503, `Your request was not sent because of a problem on our side. Please try again. ${callUs}`);
    }
  };
}
