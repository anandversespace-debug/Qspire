"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlideItem } from "@/lib/cms/types";
import { cn } from "@/lib/utils";

interface ResolvedSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

const FALLBACK_SLIDES: ResolvedSlide[] = [
  {
    id: "fallback-1",
    src: "/hero/building-1.svg",
    alt: "Corporate technology and training campus building",
    caption: "QSpire Innovation & Training Campus",
  },
  {
    id: "fallback-2",
    src: "/hero/building-2.svg",
    alt: "Modern glass-front corporate center",
    caption: "Skill Development & Placement Center",
  },
  {
    id: "fallback-3",
    src: "/hero/building-3.svg",
    alt: "Multi-tower business and technology complex",
    caption: "Enterprise Product & HR Solutions Hub",
  },
];

export function HeroCarousel({ slides }: { slides?: HeroSlideItem[] }) {
  const resolvedSlides: ResolvedSlide[] = React.useMemo(() => {
    if (!slides || slides.length === 0) return FALLBACK_SLIDES;
    return slides
      .map((s) => ({
        id: s.id,
        src: s.imageKey
          ? `/api/media/${encodeURIComponent(s.imageKey)}`
          : s.imageUrl || "/hero/building-1.svg",
        alt: s.alt,
        caption: s.caption,
      }))
      .filter((s) => Boolean(s.src));
  }, [slides]);

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused || resolvedSlides.length <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % resolvedSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused, resolvedSlides.length]);

  const safeIndex = activeIndex % resolvedSlides.length;

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + resolvedSlides.length) % resolvedSlides.length);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % resolvedSlides.length);
  }

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="QSpire Techno campus and building showcase"
    >
      {resolvedSlides.map((slide, idx) => {
        const isActive = idx === safeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              isActive ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.src}
              alt={slide.alt}
              className="h-full w-full object-cover"
            />
          </div>
        );
      })}

      {/* Dark brand scrim for readable foreground text */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#100047]/80 via-[#19006c]/75 to-[#100047]/88"
        aria-hidden="true"
      />

      {resolvedSlides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous building slide"
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 hidden h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#100047]/60 text-white backdrop-blur-xs transition-colors hover:bg-[#19006c] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f0b98c] sm:inline-flex cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next building slide"
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 hidden h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#100047]/60 text-white backdrop-blur-xs transition-colors hover:bg-[#19006c] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f0b98c] sm:inline-flex cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {resolvedSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.caption}`}
                aria-current={idx === safeIndex ? "true" : undefined}
                className={cn(
                  "h-2.5 rounded-full transition-all cursor-pointer",
                  idx === safeIndex
                    ? "w-6 bg-[#dd8540]"
                    : "w-2.5 bg-white/50 hover:bg-white/85"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
