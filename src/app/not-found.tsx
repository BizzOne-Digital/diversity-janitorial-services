import { ButtonLink } from "@/components/ui/Button";
import { RainbowRule } from "@/components/ui/Heading";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container-page section-y min-h-[60vh]">
      <h1 className="text-4xl sm:text-5xl">We could not find that page</h1>
      <RainbowRule className="mt-6" />
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
        The link may be out of date. Head back to the home page, or tell us what you need cleaned.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/get-a-quote" variant="outline">Get a Quote</ButtonLink>
      </div>
    </div>
  );
}
