import { AboutPreview } from "@/components/sections/AboutPreview";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServiceCards />
      <AboutPreview />
      <WhyChooseUs />
      <Industries />
      <ServiceAreas />
      <CtaBand />
    </>
  );
}
