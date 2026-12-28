"use client";

import type { ReactNode } from "react";
import * as m from "framer-motion/m";

type Props = { children: ReactNode; className?: string; delay?: number };

/** Fades a block in once as it scrolls into view. A noscript rule in the root layout keeps it visible without JS. */
export function Reveal({ children, className, delay = 0 }: Props) {
  return (
    <m.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
