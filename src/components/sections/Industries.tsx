import Image from "next/image";
import { industries } from "@/config/content";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function Industries() {
  return (
    <section className="section-y" aria-labelledby="industries-heading">
      <div className="container-page">
        <SectionHeading id="industries-heading" intro="Every facility has its own standards, traffic and schedule. We plan the cleaning to suit yours.">
          Industries We Serve
        </SectionHeading>
        {/* Three wide tiles above four narrower ones on desktop. */}
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12">
          {industries.map(({ icon: Icon, name, image, alt }, index) => (
            <li
              key={name}
              className={cn(index === 0 && "col-span-2", index < 3 ? "lg:col-span-4" : "lg:col-span-3")}
            >
              <Reveal delay={(index % 4) * 0.05}>
                <figure className="group relative isolate h-44 overflow-hidden rounded-xl sm:h-60">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span aria-hidden className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/35 to-navy/5" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-4 font-heading leading-snug font-bold text-white sm:p-5 sm:text-lg">
                    <Icon aria-hidden strokeWidth={1.8} className="hidden size-6 shrink-0 sm:block" />
                    {name}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
