import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { frequencyOptions, optionLabel, propertyTypeOptions, serviceOptions } from "@/config/form-options";
import { siteConfig } from "@/config/site";
import type { ContactData } from "@/lib/validation/contact";
import type { QuoteData } from "@/lib/validation/quote";
import { getEnv } from "./env";

let transporter: Transporter | undefined;

function getTransporter() {
  if (transporter) return transporter;
  const env = getEnv();
  return (transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  }));
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Row = [label: string, value: string];

function layout(title: string, intro: string[], rows: Row[], outro: string[] = []) {
  const paragraph = (text: string) =>
    `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#172033">${escapeHtml(text)}</p>`;
  const table = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 16px 10px 0;border-bottom:1px solid #dbe5f0;font-size:14px;color:#4a566b;vertical-align:top;width:36%">${escapeHtml(label)}</td><td style="padding:10px 0;border-bottom:1px solid #dbe5f0;font-size:14px;color:#172033;vertical-align:top;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const html = `<!doctype html><html lang="en"><body style="margin:0;padding:24px;background:#f5f7fa;font-family:Arial,Helvetica,sans-serif"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:10px"><tr><td style="background:#0b1c3d;padding:20px 28px;border-radius:10px 10px 0 0;color:#ffffff;font-size:17px;font-weight:bold">${escapeHtml(siteConfig.name)}</td></tr><tr><td style="padding:28px"><h1 style="margin:0 0 16px;font-size:21px;color:#0b1c3d">${escapeHtml(title)}</h1>${intro.map(paragraph).join("")}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:6px 0 20px">${table}</table>${outro.map(paragraph).join("")}</td></tr></table></body></html>`;
  const text = [title, "", ...intro, "", ...rows.map(([l, v]) => `${l}: ${v}`), "", ...outro].join("\n");
  return { html, text };
}

export async function sendQuoteNotification(quote: QuoteData) {
  const env = getEnv();
  const service = optionLabel(serviceOptions, quote.service);
  const content = layout(
    "New quote request",
    ["A new quote request came in through the website. Reply to this email to answer the customer directly."],
    [
      ["Name", quote.fullName],
      ["Business", quote.businessName],
      ["Email", quote.email],
      ["Phone", quote.phone],
      ["Address", `${quote.address}, ${quote.city}, ${quote.postalCode}`],
      ["Service", service],
      ["Property type", optionLabel(propertyTypeOptions, quote.propertyType)],
      ["Approximate size", quote.propertySize || "Not provided"],
      ["Frequency", optionLabel(frequencyOptions, quote.frequency)],
      ["Preferred date", quote.preferredDate || "Not provided"],
      ["Additional requirements", quote.requirements || "None"],
    ],
  );

  await getTransporter().sendMail({
    from: env.MAIL_FROM,
    to: env.BUSINESS_EMAIL,
    replyTo: { name: quote.fullName, address: quote.email },
    subject: `Quote request: ${service} for ${quote.businessName}`,
    ...content,
  });
}

/** Contains no free text from the form apart from the validated name. */
export async function sendQuoteAcknowledgment(quote: QuoteData) {
  const env = getEnv();
  const { phone, email, name, tagline } = siteConfig;
  const content = layout(
    "We received your quote request",
    [
      `Hello ${quote.fullName},`,
      "Thank you for contacting Diversity Janitorial Services. We have your request and will be in touch to discuss your cleaning needs.",
    ],
    [
      ["Service", optionLabel(serviceOptions, quote.service)],
      ["Frequency", optionLabel(frequencyOptions, quote.frequency)],
    ],
    [
      `If you need to add or change anything, call ${phone.display} or email ${email}.`,
      "If you did not make this request, you can ignore this message.",
      tagline,
    ],
  );

  await getTransporter().sendMail({
    from: env.MAIL_FROM,
    to: quote.email,
    replyTo: env.BUSINESS_EMAIL,
    subject: `We received your quote request | ${name}`,
    ...content,
  });
}

export async function sendContactEmail(message: ContactData) {
  const env = getEnv();
  const content = layout(
    "New contact message",
    ["A new message came in through the website. Reply to this email to answer directly."],
    [
      ["Name", message.fullName],
      ["Email", message.email],
      ["Phone", message.phone],
      ["Subject", message.subject],
      ["Message", message.message],
    ],
  );
  await getTransporter().sendMail({
    from: env.MAIL_FROM,
    to: env.BUSINESS_EMAIL,
    replyTo: { name: message.fullName, address: message.email },
    subject: `Website message: ${message.subject}`,
    ...content,
  });
}
