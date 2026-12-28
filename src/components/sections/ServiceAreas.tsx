import Image from "next/image";
import { MapPin } from "lucide-react";
import mountains from "@/assets/images/bc-mountains.jpg";
import { serviceAreas } from "@/config/content";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

export function ServiceAreas() {
  return (
    <section className="relative isolate overflow-hidden bg-sky" aria-labelledby="areas-heading">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-24">
        <Reveal>
          <SectionHeading id="areas-heading">Our Service Areas</SectionHeading>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink">
            Proudly providing commercial cleaning across Vancouver and the Sea-to-Sky.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {serviceAreas.map(({ label, image, alt }) => (
              <li key={label} className="overflow-hidden rounded-xl bg-white shadow-card">
                <Image src={image} alt={alt} sizes="(min-width: 1024px) 310px, 50vw" className="aspect-[16/9] w-full object-cover" />
                <p className="flex items-start gap-2 p-3 font-heading text-sm leading-snug font-bold text-navy sm:items-center sm:p-4 sm:text-base">
                  <MapPin aria-hidden className="size-5 shrink-0 text-royal" />
                  {label}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <Image
        src={mountains}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[50%_12%] mask-[linear-gradient(90deg,transparent_28%,#000_70%)] max-lg:hidden"
      />
    </section>
  );
}
