import { serviceAreas } from "@/config/content";
import { services } from "@/config/services";
import { siteConfig } from "@/config/site";

const businessId = `${siteConfig.url}/#business`;

const areaServed = serviceAreas.map(({ name }) => ({
  "@type": name === "Sea-to-Sky Corridor" ? "Place" : "City",
  name: `${name}, British Columbia, Canada`,
}));

/** Uses verified details only: no street address, hours, ratings or prices. */
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": businessId,
  name: siteConfig.name,
  description: siteConfig.description,
  slogan: siteConfig.tagline,
  url: siteConfig.url,
  telephone: siteConfig.phone.e164,
  email: siteConfig.email,
  logo: `${siteConfig.url}/logo.png`,
  image: `${siteConfig.url}/logo.png`,
  areaServed,
};

export const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": services.map((service) => ({
    "@type": "Service",
    "@id": `${siteConfig.url}/services#${service.slug}`,
    name: service.title,
    serviceType: service.title,
    description: service.description,
    provider: { "@id": businessId },
    areaServed,
  })),
};
