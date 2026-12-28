function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

export const siteConfig = {
  name: "Diversity Janitorial Services",
  url: resolveSiteUrl(),
  tagline: "Your Space. Our Pride. Our Community.",
  description:
    "Locally owned commercial cleaning and janitorial services for businesses across Vancouver, Squamish, Whistler and the Sea-to-Sky Corridor.",
  email: "Diversityjanitorialservice@gmail.com",
  phone: { display: "+1 289-412-1562", href: "tel:+12894121562", e164: "+12894121562" },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Get a Quote", href: "/get-a-quote" },
  { label: "Contact", href: "/contact" },
] as const;
