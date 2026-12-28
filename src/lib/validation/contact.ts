import { z } from "zod";
import { email, fullName, line, longText, phone } from "./shared";

export const contactSchema = z.object({
  fullName,
  email,
  phone,
  subject: line("a subject", 3, 120),
  message: longText(3000, 10, "Tell us a little more, at least 10 characters."),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
