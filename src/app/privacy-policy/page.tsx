import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy | Diversity Janitorial Services",
  description:
    "How Diversity Janitorial Services collects, uses and protects the information you share through our quote request and contact forms.",
  path: "/privacy-policy",
});

export default function Page() {
  return <PrivacyPage />;
}
