import { Mail, MapPin, Phone } from "lucide-react";
import heroImage from "@/assets/images/contact-hero.jpg";
import { serviceAreas } from "@/config/content";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/Heading";

/** Covers Metro Vancouver to Whistler. No marker, because the business address is not published. */
const mapUrl = "https://www.openstreetmap.org/export/embed.html?bbox=-124.10%2C49.05%2C-122.10%2C50.30&layer=mapnik";

export function ContactPage() {
  const { name, phone, email } = siteConfig;
  return (
    <>
      <PageHero
        title="Contact Us"
        intro="Have a question about our cleaning services? Call, email or send us a message."
        image={heroImage}
        imageAlt="Smiling team member in a navy polo and headset at an office desk"
        imagePosition="80% 5%"
      />

      <section className="section-y" aria-label="Contact details and form">
        <div className="container-page grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
          <div>
            <h2 className="text-2xl">{name}</h2>
            <dl className="mt-7 space-y-7">
              <div className="flex gap-4">
                <Phone aria-hidden strokeWidth={1.7} className="size-7 shrink-0 text-royal" />
                <div>
                  <dt className="text-muted">Phone</dt>
                  <dd>
                    <a href={phone.href} className="font-heading text-lg font-bold text-navy hover:text-royal">{phone.display}</a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail aria-hidden strokeWidth={1.7} className="size-7 shrink-0 text-royal" />
                <div>
                  <dt className="text-muted">Email</dt>
                  <dd>
                    <a href={`mailto:${email}`} className="font-heading font-bold break-all text-navy hover:text-royal">{email}</a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin aria-hidden strokeWidth={1.7} className="size-7 shrink-0 text-royal" />
                <div>
                  <dt className="text-muted">Service areas</dt>
                  {serviceAreas.map((area) => (
                    <dd key={area.name} className="mt-1 font-heading font-bold text-navy">{area.name}</dd>
                  ))}
                </div>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="section-y bg-sky" aria-labelledby="map-heading">
        <div className="container-page">
          <SectionHeading id="map-heading" intro="We serve businesses from Vancouver through Squamish to Whistler, along the Sea-to-Sky Corridor.">
            Where we work
          </SectionHeading>
          <iframe
            src={mapUrl}
            title="Map of the service area from Vancouver to Whistler, British Columbia"
            loading="lazy"
            className="mt-10 h-[26rem] w-full rounded-2xl border-0 bg-white shadow-card lg:h-[34rem]"
          />
        </div>
      </section>
    </>
  );
}
