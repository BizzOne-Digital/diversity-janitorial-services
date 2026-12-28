import { z } from "zod";
import { frequencyOptions, propertyTypeOptions, serviceOptions } from "@/config/form-options";
import { cleanLine, email, fullName, line, longText, optionalLine, phone } from "./shared";

const values = <T extends string>(options: readonly { value: T }[]) => options.map((o) => o.value) as [T, ...T[]];

const DAY_MS = 86_400_000;

const preferredDate = z.string().refine((value) => {
  if (value === "") return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(`${value}T00:00:00Z`);
  if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== value) return false;
  // One day of slack because the server runs in UTC and visitors do not.
  return time >= Date.now() - 2 * DAY_MS && time <= Date.now() + 730 * DAY_MS;
}, "Choose a date from today onward, within two years.");

export const quoteSchema = z.object({
  fullName,
  businessName: line("your business name", 2, 120),
  email,
  phone,
  address: line("the property address", 4, 200),
  city: line("the city", 2, 80),
  postalCode: z
    .string()
    .transform((value) => cleanLine(value).toUpperCase().replace(/[\s-]/g, ""))
    .pipe(z.string().regex(/^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]\d[ABCEGHJ-NPRSTV-Z]\d$/, "Enter a valid postal code, such as V6B 1A1."))
    .transform((value) => `${value.slice(0, 3)} ${value.slice(3)}`),
  service: z.enum(values(serviceOptions), { error: "Choose the service you need." }),
  propertyType: z.enum(values(propertyTypeOptions), { error: "Choose a property type." }),
  propertySize: optionalLine(60),
  frequency: z.enum(values(frequencyOptions), { error: "Choose how often you need cleaning." }),
  preferredDate,
  requirements: longText(2000),
  consent: z.literal(true, { error: "Please agree so we can contact you about your request." }),
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;
