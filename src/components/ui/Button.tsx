import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-royal text-white shadow-sm hover:bg-royal-dark",
  outline: "border-[1.5px] border-navy bg-white/70 text-navy hover:bg-navy hover:text-white",
  light: "border-[1.5px] border-white/80 text-white hover:bg-white hover:text-navy",
} as const;

export function buttonClass(variant: keyof typeof variants = "primary", className?: string) {
  return cn(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 py-3 text-center font-heading text-[0.95rem] font-bold transition-[background-color,color,transform] duration-200 active:scale-[0.98]",
    variants[variant],
    className,
  );
}

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  variant?: keyof typeof variants;
  arrow?: boolean;
  children: ReactNode;
};

export function ButtonLink({ href, variant, arrow, className, children, ...rest }: Props) {
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight aria-hidden className="size-[1.15rem] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </>
  );
  const classes = buttonClass(variant, className);
  // tel: and mailto: links are plain anchors; the router has nothing to do for them.
  if (!href.startsWith("/")) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}
