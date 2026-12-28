import { whyChooseUs } from "@/config/content";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseUs() {
  return (
    <section className="section-y bg-mist" aria-labelledby="why-heading">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="self-start lg:sticky lg:top-32">
          <SectionHeading
            id="why-heading"
            intro="A cleaning partner that listens, plans around your space and follows through."
          >
            Why Choose Us
          </SectionHeading>
          <ButtonLink href="/get-a-quote" arrow className="mt-8">
            Get a Quote
          </ButtonLink>
        </Reveal>
        <Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {whyChooseUs.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-5 py-5">
                <Icon aria-hidden strokeWidth={1.7} className="size-7 shrink-0 text-royal" />
                <span className="font-heading text-lg leading-snug font-bold text-navy">{title}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
