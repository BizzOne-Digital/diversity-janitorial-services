import Image from "next/image";
import teamImage from "@/assets/images/team.jpg";
import { about } from "@/config/content";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";

export function AboutPreview() {
  return (
    <section className="pb-16 lg:pb-24" aria-labelledby="about-heading">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Image
            src={teamImage}
            alt="Four smiling cleaners in navy uniforms and blue gloves standing with arms crossed in a bright office"
            quality={85}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="aspect-[3/2] rounded-2xl object-cover shadow-card"
          />
        </Reveal>
        <Reveal delay={0.08}>
          <SectionHeading id="about-heading">
            {about.heading.map((text) => (
              <span key={text} className="block">{text} </span>
            ))}
          </SectionHeading>
          <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-muted">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="font-heading text-lg leading-snug font-bold text-navy">{about.statement}</p>
          </div>
          <ButtonLink href="/about" arrow className="mt-8">
            Learn More<span className="sr-only"> about us</span>
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
