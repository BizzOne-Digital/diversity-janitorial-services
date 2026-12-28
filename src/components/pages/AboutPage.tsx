import Image from "next/image";
import heroImage from "@/assets/images/area-vancouver.jpg";
import surfaceImage from "@/assets/images/surface-care.jpg";
import lakeImage from "@/assets/images/sustainability.jpg";
import teamImage from "@/assets/images/team.jpg";
import { about, values } from "@/config/content";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";

export function AboutPage() {
  return (
    <>
      <PageHero
        title={about.heading.map((text) => (
          <span key={text} className="block">{text} </span>
        ))}
        intro={siteConfig.tagline}
        image={heroImage}
        imageAlt="Downtown Vancouver skyline and marina with mountains in the distance"
      />

      <section className="section-y" aria-labelledby="intro-heading">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading id="intro-heading">Over 20 years of professional cleaning experience</SectionHeading>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted">
              {about.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Image
              src={teamImage}
              alt="Four smiling cleaners in navy uniforms and blue gloves standing with arms crossed in a bright office"
              quality={85}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="aspect-[3/2] rounded-2xl object-cover shadow-card"
            />
          </Reveal>
        </div>
      </section>

      <section className="on-dark bg-navy" aria-label="What drives us">
        <Reveal className="container-page py-16 lg:py-20">
          <p className="max-w-4xl font-heading text-3xl leading-tight font-extrabold tracking-tight text-balance text-white sm:text-[2.6rem]">
            {about.statement}
          </p>
        </Reveal>
      </section>

      <section className="section-y" aria-labelledby="values-heading">
        <div className="container-page">
          <SectionHeading
            id="values-heading"
            intro="Our mission is to create cleaner, healthier and more welcoming environments for the businesses and communities we serve."
          >
            Mission and values
          </SectionHeading>
          <ul className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {values.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <Reveal delay={(index % 2) * 0.07} className="flex gap-5 border-t border-line pt-7">
                  <Icon aria-hidden strokeWidth={1.6} className="size-9 shrink-0 text-royal" />
                  <div>
                    <h3 className="text-xl">{title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-sky" aria-labelledby="commitment-heading">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="grid grid-cols-[1.35fr_1fr] gap-4">
            <Image
              src={surfaceImage}
              alt="Gloved hands wiping a white surface with a cloth and spray cleaner"
              sizes="(min-width: 1024px) 340px, 60vw"
              className="h-72 rounded-2xl object-cover sm:h-96"
            />
            <Image
              src={lakeImage}
              alt="Clear lake framed by evergreen forest"
              sizes="(min-width: 1024px) 250px, 40vw"
              className="h-72 rounded-2xl object-cover sm:h-96"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <SectionHeading id="commitment-heading">Our Commitment</SectionHeading>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink">{about.commitment}</p>
            <ButtonLink href="/get-a-quote" arrow className="mt-8">
              Request a Quote
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
