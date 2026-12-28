import { z } from "zod";

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g;

/** Single-line text: strips control characters and collapses whitespace. */
export const cleanLine = (value: string) => value.replace(CONTROL_CHARS, "").replace(/\s+/g, " ").trim();

/** Multi-line text: strips control characters but keeps line breaks. */
export const cleanText = (value: string) => value.replace(CONTROL_CHARS, "").replace(/\r\n?/g, "\n").trim();

export const line = (label: string, min: number, max: number) =>
  z
    .string({ error: `Enter ${label}.` })
    .transform(cleanLine)
    .pipe(z.string().min(min, `Enter ${label}.`).max(max, `Use ${max} characters or fewer.`));

export const optionalLine = (max: number) =>
  z.string().transform(cleanLine).pipe(z.string().max(max, `Use ${max} characters or fewer.`));

const tooManyLinks = (value: string) => (value.match(/https?:\/\/|www\./gi) ?? []).length <= 2;

export const longText = (max: number, min = 0, minMessage = "") =>
  z
    .string()
    .transform(cleanText)
    .pipe(
      z
        .string()
        .min(min, minMessage)
        .max(max, `Use ${max} characters or fewer.`)
        .refine(tooManyLinks, "Include no more than two links."),
    );

/** Names go into the acknowledgment email, so links and markup are not accepted. */
export const fullName = line("your full name", 2, 80).refine(
  (value) => !/[<>/\\@:]|www\.|\d{4,}/i.test(value),
  "Enter your name without links or symbols.",
);

export const email = z
  .string()
  .transform(cleanLine)
  .pipe(z.string().min(1, "Enter your email address.").max(160).pipe(z.email("Enter a valid email, such as name@company.com.")))
  .transform((value) => value.toLowerCase());

export const phone = z
  .string()
  .transform(cleanLine)
  .pipe(
    z
      .string()
      .min(1, "Enter your phone number.")
      .max(30, "Enter a valid phone number.")
      .regex(/^[+\d\s().\-]+(?:\s*(?:x|ext\.?)\s*\d{1,6})?$/i, "Enter a valid phone number, such as 604 555 0123.")
      .refine((value) => {
        const digits = value.replace(/(?:x|ext).*$/i, "").replace(/\D/g, "").length;
        return digits >= 10 && digits <= 15;
      }, "Enter the full number, including area code."),
  );

/** Sent alongside every form. Used for spam filtering and duplicate detection, never shown. */
export const submissionMetaSchema = z.object({
  submissionId: z.uuid(),
  elapsedMs: z.number().int().nonnegative(),
  website: z.string().max(200),
});

export type SubmissionMeta = z.infer<typeof submissionMetaSchema>;

export type SubmissionResponse =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };
