/** Options shared by the quote form, its validation and the notification emails. */
export const serviceOptions = [
  { value: "commercial-janitorial-cleaning", label: "Commercial & Janitorial Cleaning" },
  { value: "floor-care-restoration", label: "Professional Floor Care & Restoration" },
  { value: "carpet-upholstery-cleaning", label: "Carpet & Upholstery Cleaning" },
  { value: "specialized-cleaning", label: "Specialized Cleaning Services" },
] as const;

export type ServiceSlug = (typeof serviceOptions)[number]["value"];

export const propertyTypeOptions = [
  { value: "office", label: "Corporate office" },
  { value: "commercial-building", label: "Commercial building" },
  { value: "hospital", label: "Hospital" },
  { value: "clinic", label: "Healthcare clinic" },
  { value: "school", label: "School or educational facility" },
  { value: "retail", label: "Retail store" },
  { value: "public-facility", label: "Public facility or washroom" },
  { value: "other", label: "Other" },
] as const;

export const frequencyOptions = [
  { value: "one-time", label: "One-time" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Biweekly" },
  { value: "monthly", label: "Monthly" },
  { value: "custom", label: "Customized Schedule" },
] as const;

export function optionLabel(options: readonly { value: string; label: string }[], value: string) {
  return options.find((option) => option.value === value)?.label ?? value;
}

export function isServiceSlug(value: string | null): value is ServiceSlug {
  return serviceOptions.some((option) => option.value === value);
}
