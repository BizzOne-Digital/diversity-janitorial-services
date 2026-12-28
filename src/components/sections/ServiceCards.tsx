import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/config/services";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

export function ServiceCards() {
  return (
    <section className="section-y" aria-labelledby="services-heading">
      <div className="container-page">
        <SectionHeading id="services-heading" align="center">
          Our Professional Cleaning Services
        </SectionHeading>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ slug, title, summary, card }, index) => (
            <li key={slug}>
              <Reveal delay={index * 0.07} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-card transition-[box-shadow,transform] duration-300 focus-within:shadow-lift hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="relative aspect-[7/5] overflow-hidden">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      quality={85}
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex grow flex-col p-5">
                    <h3 className="text-lg leading-snug">{title}</h3>
                    <p className="mt-2.5 mb-5 leading-relaxed text-muted">{summary}</p>
                    <Link
                      href={`/services#${slug}`}
                      className="mt-auto inline-flex items-center gap-2 self-start rounded font-heading font-bold text-royal after:absolute after:inset-0"
                    >
                      Learn More<span className="sr-only"> about {title}</span>
                      <ArrowRight aria-hidden className="size-[1.15rem] transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
