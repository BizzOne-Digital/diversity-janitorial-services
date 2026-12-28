import { HomePage } from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Commercial Cleaning Services Vancouver | Diversity Janitorial",
  description:
    "Commercial cleaning and janitorial services in Vancouver, Squamish, Whistler and the Sea-to-Sky Corridor. Over 20 years of experience. Request a quote.",
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
