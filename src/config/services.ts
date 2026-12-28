import type { StaticImageData } from "next/image";
import cardCommercial from "@/assets/images/card-commercial.jpg";
import cardFloor from "@/assets/images/card-floor.jpg";
import cardCarpet from "@/assets/images/card-carpet.jpg";
import cardSpecialized from "@/assets/images/card-specialized.jpg";
import commercial from "@/assets/images/service-commercial.jpg";
import floor from "@/assets/images/service-floor.jpg";
import carpet from "@/assets/images/service-carpet.jpg";
import specialized from "@/assets/images/service-specialized.jpg";
import type { ServiceSlug } from "./form-options";

type ServiceImage = { src: StaticImageData; alt: string };

export type Service = {
  slug: ServiceSlug;
  title: string;
  summary: string;
  description: string;
  included: string[];
  card: ServiceImage;
  image: ServiceImage;
};

export const services: Service[] = [
  {
    slug: "commercial-janitorial-cleaning",
    title: "Commercial & Janitorial Cleaning",
    summary: "Daily and scheduled cleaning that keeps offices and facilities ready for business.",
    description:
      "Dependable cleaning for workplaces and public spaces, scheduled around your operating hours. We look after the areas your staff, visitors and customers use every day, with close attention to washrooms and high-touch surfaces.",
    included: [
      "Corporate offices and commercial buildings",
      "Public facilities and washrooms",
      "Hospitals, medical centres and healthcare clinics",
      "Retail stores and business facilities",
      "Schools and educational facilities",
      "Daily and scheduled janitorial services",
      "High-touch surface cleaning and disinfection",
    ],
    card: { src: cardCommercial, alt: "Cleaner in a navy uniform and blue gloves wiping an office desk with a yellow cloth" },
    image: { src: commercial, alt: "Two cleaners disinfecting a door handle and wiping a meeting table in an office" },
  },
  {
    slug: "floor-care-restoration",
    title: "Professional Floor Care & Restoration",
    summary: "Stripping, waxing, polishing and deep scrubbing that bring hard floors back to life.",
    description:
      "Floors take the most wear in any commercial space. We clean, restore and maintain them using methods matched to each flooring type, so they look better and last longer between major work.",
    included: [
      "Floor stripping and waxing",
      "Floor polishing and buffing",
      "Deep floor cleaning and scrubbing",
      "Hard floor maintenance",
      "Tile and grout cleaning",
      "Specialized care for various flooring types",
    ],
    card: { src: cardFloor, alt: "Floor polishing machine buffing a glossy floor in a commercial lobby" },
    image: { src: floor, alt: "Cleaner operating a walk-behind floor scrubber in a bright commercial corridor" },
  },
  {
    slug: "carpet-upholstery-cleaning",
    title: "Carpet & Upholstery Cleaning",
    summary: "Steam and deep cleaning that lifts dirt, stains and odours from carpet and fabric.",
    description:
      "Carpet and fabric hold on to dust, stains and odours that everyday vacuuming leaves behind. Our deep cleaning refreshes floors and furniture for a more comfortable, more welcoming space.",
    included: [
      "Professional carpet steam cleaning",
      "Deep carpet cleaning",
      "Upholstered furniture cleaning",
      "Fabric chairs, sofas and office partitions",
      "Stain and odour treatment",
    ],
    card: { src: cardCarpet, alt: "Carpet extraction wand leaving a clean strip on a grey office carpet" },
    image: { src: carpet, alt: "Cleaner deep cleaning a fabric office sofa with an upholstery extraction tool" },
  },
  {
    slug: "specialized-cleaning",
    title: "Specialized Cleaning Services",
    summary: "Seasonal, move-in, move-out and custom programs for needs outside the routine.",
    description:
      "Some jobs fall outside a regular schedule. Tell us what your space needs and we will build a cleaning program around it, from a one-time seasonal deep clean to preparing a unit for its next tenant.",
    included: [
      "Seasonal deep cleaning",
      "Move-in and move-out commercial cleaning",
      "Customized cleaning programs",
      "Environmentally responsible cleaning solutions",
    ],
    card: { src: cardSpecialized, alt: "Window cleaner washing commercial building glass with a long extension pole" },
    image: { src: specialized, alt: "Cleaning crew washing windows and mopping the floor of an empty commercial unit" },
  },
];

export const servicesIntro =
  "Creating cleaner, healthier and more welcoming environments for businesses and communities across Vancouver, Squamish, Whistler and the Sea-to-Sky Corridor.";
