import type { MetadataRoute } from "next";
import { navLinks, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navLinks.map(({ href }) => href), "/privacy-policy"].map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
  }));
}
