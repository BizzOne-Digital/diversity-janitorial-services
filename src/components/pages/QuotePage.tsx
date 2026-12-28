import { Suspense } from "react";
import { Mail, Phone } from "lucide-react";
import heroImage from "@/assets/images/quote-hero.jpg";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/sections/PageHero";
import { FormSkeleton } from "@/components/forms/FormSkeleton";
import { QuoteForm } from "@/components/forms/QuoteForm";

const steps = [
  { title: "Send your request", text: "Tell us about your property, the service you need and how often." },
  { title: "We get in touch", text: "We contact you to talk through your space, schedule and priorities." },
  { title: "Receive your quote", text: "You get a customized cleaning plan and quote for your business." },
];

export function QuotePage() {
  return (
    <>
      <PageHero
        title="Get a Quote"
        intro="Tell us about your space and we will prepare a cleaning plan and quote that fit your business."
        image={heroImage}
        imageAlt="Cleaning supervisor reviewing a cleaning plan on a clipboard with a business manager"
        imagePosition="70% 8%"
      />
      <section className="section-y" aria-label="Quote request">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_21rem] lg:gap-14">
          <Suspense fallback={<FormSkeleton />}>
            <QuoteForm />
          </Suspense>

          <aside className="self-start lg:sticky lg:top-32">
            <h2 className="text-2xl">What happens next</h2>
            <ol className="mt-6 space-y-6">
              {steps.map(({ title, text }, index) => (
                <li key={title} className="flex gap-4">
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-sky font-heading font-bold text-royal">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-base">{title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 border-t border-line pt-6">
              <p className="font-heading font-bold text-navy">Prefer to talk?</p>
              <a href={siteConfig.phone.href} className="mt-3 flex items-center gap-3 font-semibold text-royal hover:underline">
                <Phone aria-hidden className="size-5 shrink-0" />
                {siteConfig.phone.display}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="mt-3 flex items-start gap-3 text-[0.9rem] font-semibold break-all text-royal hover:underline">
                <Mail aria-hidden className="mt-0.5 size-5 shrink-0" />
                {siteConfig.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
