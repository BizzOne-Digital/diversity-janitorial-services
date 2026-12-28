import { sendContactEmail } from "@/lib/server/email";
import { createSubmissionHandler } from "@/lib/server/submission";
import { contactSchema } from "@/lib/validation/contact";

export const POST = createSubmissionHandler({
  name: "contact",
  schema: contactSchema,
  notify: sendContactEmail,
});
