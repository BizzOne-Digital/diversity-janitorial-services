import { trustHighlights } from "@/config/content";

export function TrustStrip() {
  return (
    <section aria-label="Why businesses trust us" className="border-b border-line bg-white">
      <ul className="container-page grid gap-y-6 py-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1.15fr_1fr] lg:gap-y-0 lg:divide-x lg:divide-line lg:py-9">
        {trustHighlights.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-4 sm:pr-6 lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <Icon aria-hidden strokeWidth={1.6} className="size-10 shrink-0 text-royal" />
            <span className="font-heading leading-snug font-bold text-navy">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
