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
      className="relative w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_12px_32px_rgb(25_0_108_/_8%)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="QSpire Techno campus and building showcase"
    >
      <div className="relative aspect-[16/10] w-full sm:aspect-[16/10]">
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
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "auto"}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#100047]/85 via-[#100047]/40 to-transparent px-5 py-4 text-left sm:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#f0b98c]">
                  0{idx + 1} / 0{resolvedSlides.length}
                </p>
                <p className="text-sm font-medium text-white sm:text-base">
                  {slide.caption}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {resolvedSlides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous building slide"
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#100047]/65 text-white backdrop-blur-xs transition-colors hover:bg-[#19006c] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f0b98c] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next building slide"
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#100047]/65 text-white backdrop-blur-xs transition-colors hover:bg-[#19006c] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f0b98c] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-3 right-4 z-20 flex items-center gap-1">
            {resolvedSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.caption}`}
                aria-current={idx === safeIndex ? "true" : undefined}
                className="group inline-flex h-8 min-w-8 items-center justify-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0b98c] cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2.5 rounded-full transition-all",
                    idx === safeIndex
                      ? "w-6 bg-[#dd8540]"
                      : "w-2.5 bg-white/55 group-hover:bg-white/85"
                  )}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
