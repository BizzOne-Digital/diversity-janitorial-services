import Image from "next/image";
import heroImage from "@/assets/images/hero-team.jpg";
import { ButtonLink } from "@/components/ui/Button";
import { RainbowRule } from "@/components/ui/Heading";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-sky">
      <div className="container-page">
        <div className="rise py-12 lg:flex lg:min-h-[36rem] lg:w-[45%] lg:flex-col lg:justify-center lg:py-16 xl:min-h-[39rem]">
          <h1 className="text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-[2.4rem] xl:text-[3.05rem]">
            <span className="block sm:whitespace-nowrap">Exceptional Cleaning. </span>
            <span className="block">Diverse Solutions. </span>
            <span className="block">Uncompromising Standards.</span>
          </h1>
          <RainbowRule className="mt-6 w-44" />
          <p className="mt-6 max-w-md text-lg lg:max-w-sm xl:max-w-md leading-relaxed text-ink">
            Professional commercial cleaning services across Vancouver, Squamish, Whistler and the Sea-to-Sky Corridor.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/get-a-quote" arrow className="max-sm:grow">
              Get a Quote
            </ButtonLink>
            <ButtonLink href="/services" variant="outline" className="max-sm:grow">
              Explore Services
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="relative aspect-[3/2] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:aspect-auto lg:w-[57%] xl:w-[61%]">
        <Image
          src={heroImage}
          alt="Janitorial team in navy uniforms cleaning a bright office with floor-to-ceiling windows and mountain views"
          fill
          preload
          fetchPriority="high"
          quality={85}
          sizes="(min-width: 1024px) 61vw, 100vw"
          className="object-cover object-[60%_35%] lg:mask-[linear-gradient(90deg,transparent,#000_13%)]"
        />
      </div>
    </section>
  );
}
