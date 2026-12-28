import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const socialImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Diversity Janitorial Services: commercial cleaning from Vancouver to Whistler",
};

type PageMeta = { title: string; description: string; path: string };

export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_CA",
      siteName: siteConfig.name,
      url: path,
      title,
      description,
      images: [socialImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}
