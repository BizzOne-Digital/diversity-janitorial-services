import { QuotePage } from "@/components/pages/QuotePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Get a Commercial Cleaning Quote | Diversity Janitorial Services",
  description:
    "Request a customized quote for office, floor, carpet or specialized commercial cleaning in Vancouver, Squamish, Whistler and the Sea-to-Sky Corridor.",
  path: "/get-a-quote",
});

export default function Page() {
  return <QuotePage />;
}
