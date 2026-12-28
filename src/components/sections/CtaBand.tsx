import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { RainbowRule } from "@/components/ui/Heading";

export function CtaBand() {
  const { phone, tagline } = siteConfig;
  return (
    <section className="on-dark bg-navy text-white" aria-labelledby="cta-heading">
      <div className="container-page grid gap-8 py-14 lg:grid-cols-[1.15fr_1fr_auto] lg:items-center lg:gap-12 lg:py-16">
        <div>
          <h2 id="cta-heading" className="text-3xl leading-[1.15] text-white sm:text-4xl">
            {tagline}
          </h2>
          <RainbowRule className="mt-5 w-40" />
        </div>
        <div className="lg:border-l lg:border-white/30 lg:pl-12">
          <p className="text-lg leading-relaxed text-white/90">
            Let us create a cleaner, healthier and more welcoming environment for your business.
          </p>
          <a href={phone.href} className="mt-4 inline-block rounded font-heading text-2xl font-bold text-white underline-offset-4 hover:underline">
            {phone.display}
          </a>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <ButtonLink href="/get-a-quote" arrow>
            Request a Quote
          </ButtonLink>
          <ButtonLink href={phone.href} variant="light">
            <Phone aria-hidden className="size-[1.15rem]" />
            Call Now
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
