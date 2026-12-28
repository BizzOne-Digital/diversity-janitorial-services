import Image from "next/image";
import { Check } from "lucide-react";
import heroImage from "@/assets/images/services-hero.jpg";
import { services, servicesIntro } from "@/config/services";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";

export function ServicesPage() {
  return (
    <>
      <PageHero
        title="Commercial Cleaning Services"
        intro={servicesIntro}
        image={heroImage}
        imageAlt="Spotless open-plan office with tall windows, sunlight and a polished floor"
      >
        <ButtonLink href="/get-a-quote" arrow>
          Request a Quote
        </ButtonLink>
      </PageHero>

      <nav aria-label="Services on this page" className="border-b border-line">
        <ul className="container-page grid gap-x-8 py-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ slug, title }) => (
            <li key={slug}>
              <a href={`#${slug}`} className="block py-2.5 font-heading text-[0.95rem] leading-snug font-bold text-navy transition-colors hover:text-royal">
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map(({ slug, title, description, included, image }, index) => {
        const flipped = index % 2 === 1;
        return (
          <section key={slug} id={slug} aria-labelledby={`${slug}-heading`} className={cn("section-y", flipped && "bg-mist")}>
            <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={cn(flipped && "lg:order-2")}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="aspect-[3/2] rounded-2xl object-cover shadow-card"
                />
              </Reveal>
              <Reveal delay={0.08}>
                <SectionHeading id={`${slug}-heading`}>{title}</SectionHeading>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
                <ul className="mt-6 space-y-3">
                  {included.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed">
                      <Check aria-hidden strokeWidth={2.5} className="mt-1 size-[1.15rem] shrink-0 text-royal" />
                      {item}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={`/get-a-quote?service=${slug}`} arrow className="mt-8">
                  Request a Quote<span className="sr-only"> for {title}</span>
                </ButtonLink>
              </Reveal>
            </div>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
