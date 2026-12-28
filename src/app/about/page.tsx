import { AboutPage } from "@/components/pages/AboutPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Our Janitorial Team | Diversity Janitorial Services",
  description:
    "Meet a locally owned commercial cleaning company with over 20 years of professional experience serving Vancouver, Squamish, Whistler and the Sea-to-Sky.",
  path: "/about",
});

export default function Page() {
  return <AboutPage />;
}
