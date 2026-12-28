import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import { RainbowRule } from "@/components/ui/Heading";

type Props = {
  title: ReactNode;
  intro?: string;
  image: StaticImageData;
  imageAlt: string;
  /** Keeps faces in frame when the banner crops the photo. */
  imagePosition?: string;
  children?: ReactNode;
};

export function PageHero({ title, intro, image, imageAlt, imagePosition, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-sky">
      <div className="container-page">
        <div className="rise py-12 lg:flex lg:min-h-[27rem] lg:w-[48%] lg:flex-col lg:justify-center lg:py-16">
          <h1 className="text-4xl leading-[1.1] sm:text-5xl">{title}</h1>
          <RainbowRule className="mt-6 w-40" />
          {intro && <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
      <div className="relative aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:aspect-auto lg:w-[56%]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 56vw, 100vw"
          style={{ objectPosition: imagePosition }}
          className="object-cover lg:fade-left"
        />
      </div>
    </section>
  );
}
