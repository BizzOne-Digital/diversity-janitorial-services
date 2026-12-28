import { cacheLife } from "next/cache";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { serviceAreas } from "@/config/content";
import { services } from "@/config/services";
import { navLinks, siteConfig } from "@/config/site";
import { Logo } from "./Logo";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClass = "inline-block py-1.5 text-muted transition-colors hover:text-royal";
const headingClass = "font-heading text-base font-bold text-navy";

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="container-page grid gap-x-10 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.4fr_1.1fr] lg:py-16">
        <div>
          <Logo className="h-[4.75rem]" />
          <p className="mt-4 max-w-xs leading-relaxed text-muted">{siteConfig.description}</p>
        </div>

        <nav aria-labelledby="footer-links">
          <p id="footer-links" className={headingClass}>Quick links</p>
          <ul className="mt-3">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-services">
          <p id="footer-services" className={headingClass}>Cleaning services</p>
          <ul className="mt-3">
            {services.map(({ slug, title }) => (
              <li key={slug}>
                <Link href={`/services#${slug}`} className={linkClass}>{title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={headingClass}>Service areas</p>
          <ul className="mt-3">
            {serviceAreas.map(({ label }) => (
              <li key={label} className="py-1.5 text-muted">{label}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page">
        <div className="flex flex-col gap-x-10 gap-y-4 border-t border-line py-7 md:flex-row md:flex-wrap md:items-center">
          <a href={siteConfig.phone.href} className="inline-flex items-center gap-2.5 font-semibold text-navy hover:text-royal">
            <Phone aria-hidden className="size-[1.1rem] text-royal" />
            {siteConfig.phone.display}
          </a>
          <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2.5 font-semibold break-all text-navy hover:text-royal">
            <Mail aria-hidden className="size-[1.1rem] shrink-0 text-royal" />
            {siteConfig.email}
          </a>
          <p className="text-sm text-muted md:ml-auto">
            © <CopyrightYear /> {siteConfig.name}.{" "}
            <Link href="/privacy-policy" className="ml-2 underline underline-offset-4 hover:text-royal">Privacy Policy</Link>
          </p>
        </div>
      </div>
      <div aria-hidden className="h-1 bg-rainbow" />
    </footer>
  );
}
