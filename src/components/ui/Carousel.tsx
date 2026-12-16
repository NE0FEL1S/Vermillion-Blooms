"use client";

import { Children, useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CarouselProps {
  /** Accessible name, e.g. "Popular bouquets". */
  label: string;
  children: React.ReactNode;
}

export const arrowButtonClass =
  "grid size-11 place-items-center rounded-full bg-white text-mood-deep shadow-soft ring-1 ring-line " +
  "transition-[opacity,transform,background-color] duration-300 hover:bg-tint motion-safe:enabled:hover:scale-105 " +
  "disabled:cursor-not-allowed disabled:opacity-40";

/**
 * Native scroll-snap carousel: swipe, trackpad and keyboard scrolling work for free;
 * arrows step one card at a time. No library, no autoplay.
 */
export function Carousel({ label, children }: CarouselProps) {
  const trackId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const slides = Children.toArray(children);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update); // also fires once on observe
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    const first = el?.querySelector("li");
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(first.parentElement!).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (first.getBoundingClientRect().width + gap), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="relative">
      <div
        id={trackId}
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        className="no-scrollbar -mx-5 -mb-6 snap-x snap-mandatory overflow-x-auto scroll-px-5 px-5 pt-4 pb-14"
      >
        <ul className="flex gap-5">
          {slides.map((slide, i) => (
            <li
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              className="shrink-0 basis-[78%] snap-start sm:basis-[calc((100%-1.25rem)/2.3)] lg:basis-[calc((100%-3.75rem)/4)] 2xl:basis-[calc((100%-5rem)/5)] min-[120rem]:basis-[calc((100%-6.25rem)/6)]"
            >
              {slide}
            </li>
          ))}
        </ul>
      </div>

      {/* One set of arrows: a centred row on mobile, floating at the sides from md up. */}
      <div className="mt-1 flex justify-center gap-3 md:contents">
        <button
          type="button"
          aria-controls={trackId}
          aria-label="Previous"
          disabled={!canPrev}
          onClick={() => scroll(-1)}
          className={`${arrowButtonClass} md:absolute md:top-[38%] md:-left-5 md:z-10`}
        >
          <ArrowLeft aria-hidden className="size-5" />
        </button>
        <button
          type="button"
          aria-controls={trackId}
          aria-label="Next"
          disabled={!canNext}
          onClick={() => scroll(1)}
          className={`${arrowButtonClass} md:absolute md:top-[38%] md:-right-5 md:z-10`}
        >
          <ArrowRight aria-hidden className="size-5" />
        </button>
      </div>
    </div>
  );
}
