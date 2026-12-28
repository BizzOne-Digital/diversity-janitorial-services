import { ContactPage } from "@/components/pages/ContactPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Us in Vancouver & Sea-to-Sky | Diversity Janitorial Services",
  description:
    "Call +1 289-412-1562 or send a message to Diversity Janitorial Services, serving businesses in Vancouver, Squamish, Whistler and the Sea-to-Sky Corridor.",
  path: "/contact",
});

export default function Page() {
  return <ContactPage />;
}
