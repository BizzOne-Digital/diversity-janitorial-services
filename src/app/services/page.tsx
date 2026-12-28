import { ServicesPage } from "@/components/pages/ServicesPage";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { servicesSchema } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Office, Floor & Carpet Cleaning in BC | Diversity Janitorial Services",
  description:
    "Office cleaning, janitorial services, professional floor care, and commercial carpet cleaning for businesses in Vancouver, Squamish and Whistler, BC.",
  path: "/services",
});

export default function Page() {
  return (
    <>
      <ServicesPage />
      <JsonLd data={servicesSchema} />
    </>
  );
}
