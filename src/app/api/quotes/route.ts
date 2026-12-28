import { sendQuoteAcknowledgment, sendQuoteNotification } from "@/lib/server/email";
import { createSubmissionHandler } from "@/lib/server/submission";
import { quoteSchema } from "@/lib/validation/quote";

export const POST = createSubmissionHandler({
  name: "quotes",
  schema: quoteSchema,
  notify: sendQuoteNotification,
  acknowledge: sendQuoteAcknowledgment,
});
