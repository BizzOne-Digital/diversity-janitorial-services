"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { frequencyOptions, isServiceSlug, propertyTypeOptions, serviceOptions } from "@/config/form-options";
import { siteConfig } from "@/config/site";
import { quoteSchema, type QuoteInput } from "@/lib/validation/quote";
import { FieldError, Honeypot, SelectField, TextAreaField, TextField } from "./fields";
import { FormError, FormSuccess, SubmitButton } from "./FormFeedback";
import { useSubmission } from "./useSubmission";

const defaults = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
  service: "" as QuoteInput["service"],
  propertyType: "" as QuoteInput["propertyType"],
  propertySize: "",
  frequency: "" as QuoteInput["frequency"],
  preferredDate: "",
  requirements: "",
  consent: false as unknown as true,
} satisfies QuoteInput;

const groupClass = "grid gap-6 sm:grid-cols-2";
const legendClass = "mb-6 font-heading text-2xl font-extrabold tracking-tight text-navy";

function localToday() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function QuoteForm() {
  const requested = useSearchParams().get("service");
  const preselected = isServiceSlug(requested) ? requested : undefined;
  const [today] = useState(localToday);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    reset,
    formState: { errors },
  } = useForm<QuoteInput>({
    // Raw values are sent; the server runs the same schema and emails its cleaned output.
    resolver: zodResolver(quoteSchema, undefined, { raw: true }),
    defaultValues: { ...defaults, service: preselected ?? defaults.service },
  });
  const { status, submit, restart, honeypotRef } = useSubmission<QuoteInput>("/api/quotes", setError);

  // The router can keep this page mounted, so follow later links to a different service.
  useEffect(() => {
    if (preselected) setValue("service", preselected);
  }, [preselected, setValue]);

  if (status.state === "success") {
    return (
      <FormSuccess
        title="Your request has been sent"
        text={`Thank you. We will contact you to discuss your cleaning needs. For anything urgent, call ${siteConfig.phone.display}.`}
        action="Send another request"
        onRestart={() => {
          reset();
          restart();
        }}
      />
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="relative space-y-12">
      <fieldset>
        <legend className={legendClass}>Your details</legend>
        <div className={groupClass}>
          <TextField label="Full Name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
          <TextField label="Business / Company Name" autoComplete="organization" error={errors.businessName?.message} {...register("businessName")} />
          <TextField label="Email Address" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
          <TextField label="Phone Number" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
        </div>
      </fieldset>

      <fieldset>
        <legend className={legendClass}>Your property</legend>
        <div className={groupClass}>
          <TextField className="sm:col-span-2" label="Property / Business Address" autoComplete="street-address" error={errors.address?.message} {...register("address")} />
          <TextField label="City" autoComplete="address-level2" error={errors.city?.message} {...register("city")} />
          <TextField label="Postal Code" autoComplete="postal-code" placeholder="V6B 1A1" error={errors.postalCode?.message} {...register("postalCode")} />
          <SelectField label="Property Type" options={propertyTypeOptions} placeholder="Choose a property type" error={errors.propertyType?.message} {...register("propertyType")} />
          <TextField label="Approximate Property Size" optional placeholder="e.g. 2,500 sq ft" error={errors.propertySize?.message} {...register("propertySize")} />
        </div>
      </fieldset>

      <fieldset>
        <legend className={legendClass}>Your cleaning needs</legend>
        <div className={groupClass}>
          <SelectField className="sm:col-span-2" label="Required Cleaning Service" options={serviceOptions} placeholder="Choose a service" error={errors.service?.message} {...register("service")} />
          <SelectField label="Cleaning Frequency" options={frequencyOptions} placeholder="Choose a frequency" error={errors.frequency?.message} {...register("frequency")} />
          <TextField label="Preferred Service Date" optional type="date" min={today} error={errors.preferredDate?.message} {...register("preferredDate")} />
          <TextAreaField
            className="sm:col-span-2"
            label="Additional Requirements"
            optional
            placeholder="Access hours, areas that need extra attention, more than one service"
            error={errors.requirements?.message}
            {...register("requirements")}
          />
        </div>
      </fieldset>

      <Honeypot ref={honeypotRef} />

      <div className="space-y-6">
        <div>
          <div className="flex gap-3">
            <input
              id="consent"
              type="checkbox"
              aria-required
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              className="mt-1 size-5 shrink-0 cursor-pointer accent-royal"
              {...register("consent")}
            />
            <label htmlFor="consent" className="leading-relaxed">
              I agree that {siteConfig.name} may use this information to contact me about my request, as described in the{" "}
              <Link href="/privacy-policy" className="font-semibold text-royal underline underline-offset-4">Privacy Policy</Link>.
            </label>
          </div>
          <FieldError id="consent-error">{errors.consent?.message}</FieldError>
        </div>
        <FormError message={status.state === "error" ? status.message : undefined} />
        <SubmitButton pending={status.state === "pending"}>Request a Quote</SubmitButton>
      </div>
    </form>
  );
}
