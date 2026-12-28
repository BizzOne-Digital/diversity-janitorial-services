import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { RainbowRule } from "@/components/ui/Heading";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export function PrivacyPage() {
  const { name, email, phone } = siteConfig;
  return (
    <div className="container-page section-y">
      <div className="max-w-3xl">
        <h1 className="text-4xl sm:text-5xl">Privacy Policy</h1>
        <RainbowRule className="mt-6" />
        <p className="mt-6 text-lg leading-relaxed text-ink">
          This policy explains what information {name} collects through this website and how we use it.
        </p>
        <div className="mt-10 space-y-10">
          <Section title="Information you give us">
            <p>
              When you request a quote, we collect your name, business name, email address, phone number, property address
              and the details of the cleaning you need. When you send a contact message, we collect your name, email
              address, phone number, subject and message.
            </p>
          </Section>
          <Section title="Information collected automatically">
            <p>
              To protect our forms from spam, our server briefly checks your IP address when you submit a form. This
              website does not save it, and does not use advertising or analytics cookies.
            </p>
            <p>
              The map on our Contact page is provided by OpenStreetMap, which receives your IP address when the map loads.
            </p>
          </Section>
          <Section title="How we use your information">
            <p>
              We use your information to respond to you, prepare your quote and arrange services. We also send a
              confirmation email when you request a quote. We do not sell your information.
            </p>
          </Section>
          <Section title="Who can access it">
            <p>
              What you send through our forms is delivered to our email inbox and is not kept in a website database. It is
              available to our team and to the service providers that host this website and deliver our email. These
              providers may process information outside Canada.
            </p>
          </Section>
          <Section title="Your choices">
            <p>
              You can ask to see, correct or delete the information we hold about you, or withdraw your consent to be
              contacted. Email{" "}
              <a href={`mailto:${email}`} className="font-semibold break-all text-royal underline underline-offset-4">{email}</a> or call{" "}
              <a href={phone.href} className="font-semibold text-royal underline underline-offset-4">{phone.display}</a>.
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}
