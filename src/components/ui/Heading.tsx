import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function RainbowRule({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block h-1 w-32 rounded-full bg-rainbow", className)} />;
}

type Props = {
  children: ReactNode;
  id?: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ children, id, intro, align = "left", className }: Props) {
  const centered = align === "center";
  return (
    <div className={cn(centered && "mx-auto text-center", "max-w-2xl", className)}>
      <h2 id={id} className="text-3xl leading-[1.15] sm:text-4xl">
        {children}
      </h2>
      <RainbowRule className={cn("mt-5", centered && "mx-auto")} />
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
