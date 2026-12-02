"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

/**
 * Scoped GSAP reveal animation using transform + opacity only.
 * Respects prefers-reduced-motion and cleans up ScrollTrigger instances on unmount.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  immediate = false,
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) return;

      if (immediate) {
        gsap.from(el, {
          opacity: 0,
          y,
          duration: 0.45,
          delay,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      } else {
        gsap.from(el, {
          opacity: 0,
          y,
          duration: 0.4,
          delay,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        });
      }
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
