"use client";

import { siteConfig } from "@/config/site";
import { buttonClass } from "@/components/ui/Button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-page section-y min-h-[60vh]">
      <h1 className="text-4xl sm:text-5xl">This page did not load</h1>
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
        Try again, or call{" "}
        <a href={siteConfig.phone.href} className="font-semibold text-royal underline underline-offset-4">{siteConfig.phone.display}</a> and we will help you directly.
      </p>
      <button type="button" onClick={reset} className={buttonClass("primary", "mt-8 cursor-pointer")}>
        Try again
      </button>
    </div>
  );
}
