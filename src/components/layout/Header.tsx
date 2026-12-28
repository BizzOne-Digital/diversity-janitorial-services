"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onResize = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-white transition-shadow duration-300",
        scrolled || open ? "shadow-[0_2px_20px_rgb(11_28_61/0.1)]" : "shadow-[0_1px_0_var(--color-line)]",
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-2 lg:h-20 lg:gap-6">
        <Logo eager className="h-[3.75rem] max-[22.5rem]:h-12 lg:h-[4.6rem]" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-10">
            {navLinks.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className="group relative block py-2 font-heading text-[0.95rem] font-semibold text-navy transition-colors hover:text-royal"
                  >
                    {label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-0 bottom-0 h-[3px] origin-left rounded-full bg-rainbow transition-transform duration-300",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="/get-a-quote">Request a Quote</ButtonLink>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a
            href={siteConfig.phone.href}
            aria-label={`Call ${siteConfig.phone.display}`}
            className="grid size-12 place-items-center rounded-lg text-royal"
          >
            <Phone aria-hidden className="size-6" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="grid size-12 cursor-pointer place-items-center rounded-lg text-navy"
          >
            {open ? <X aria-hidden className="size-7" /> : <Menu aria-hidden className="size-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col pt-3 pb-10">
              <ul>
                {navLinks.map(({ label, href }) => {
                  const active = pathname === href;
                  return (
                    <li key={href} className="border-b border-line">
                      <Link
                        href={href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className="block py-4 font-heading text-xl font-bold text-navy"
                      >
                        <span className="relative inline-block">
                          {label}
                          {active && <span aria-hidden className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-rainbow" />}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <ButtonLink href="/get-a-quote" onClick={close} arrow className="mt-8">
                Request a Quote
              </ButtonLink>
              <ButtonLink href={siteConfig.phone.href} variant="outline" className="mt-3">
                <Phone aria-hidden className="size-[1.15rem]" />
                {siteConfig.phone.display}
              </ButtonLink>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
