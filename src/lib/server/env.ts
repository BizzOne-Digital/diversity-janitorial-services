import "server-only";
import { z } from "zod";

const envSchema = z.object({
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().positive(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  MAIL_FROM: z.string().min(3),
  BUSINESS_EMAIL: z.email(),
});

let cached: z.infer<typeof envSchema> | undefined;

/** Validated on first use, so the site can build before secrets are configured. */
export function getEnv() {
  if (cached) return cached;
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    // Names only. Values must never reach the logs.
    const names = [...new Set(parsed.error.issues.map((issue) => issue.path.join(".")))];
    throw new Error(`Missing or invalid environment variables: ${names.join(", ")}`);
  }
  return (cached = parsed.data);
}
