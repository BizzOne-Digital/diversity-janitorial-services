import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/logo.png";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function Logo({ className, eager }: { className?: string; eager?: boolean }) {
  return (
    <Link href="/" className="relative z-10 block shrink-0 rounded-md" aria-label={`${siteConfig.name} home`}>
      <Image src={logo} alt="" sizes="300px" quality={85} loading={eager ? "eager" : "lazy"} className={cn("w-auto", className)} />
    </Link>
  );
}
