"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { siteConfig } from "@/config/site";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";
import { Honeypot, TextAreaField, TextField } from "./fields";
import { FormError, FormSuccess, SubmitButton } from "./FormFeedback";
import { useSubmission } from "./useSubmission";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema, undefined, { raw: true }),
    defaultValues: { fullName: "", email: "", phone: "", subject: "", message: "" },
  });
  const { status, submit, restart, honeypotRef } = useSubmission<ContactInput>("/api/contact", setError);

  if (status.state === "success") {
    return (
      <FormSuccess
        title="Your message has been sent"
        text={`Thank you for getting in touch. We will reply as soon as we can. For anything urgent, call ${siteConfig.phone.display}.`}
        action="Send another message"
        onRestart={() => {
          reset();
          restart();
        }}
      />
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="relative space-y-6">
      <h2 className="text-2xl">Send us a message</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField className="sm:col-span-2" label="Full Name" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
        <TextField label="Email Address" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <TextField label="Phone Number" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
        <TextField className="sm:col-span-2" label="Subject" error={errors.subject?.message} {...register("subject")} />
        <TextAreaField className="sm:col-span-2" label="Message" error={errors.message?.message} {...register("message")} />
      </div>
      <Honeypot ref={honeypotRef} />
      <p className="text-sm leading-relaxed text-muted">
        We use these details only to reply to you. See our{" "}
        <Link href="/privacy-policy" className="font-semibold text-royal underline underline-offset-4">Privacy Policy</Link>.
      </p>
      <FormError message={status.state === "error" ? status.message : undefined} />
      <SubmitButton pending={status.state === "pending"}>Send Message</SubmitButton>
    </form>
  );
}
