"use client";

import { Children, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CarouselProps {
  /** Accessible name, e.g. "Popular bouquets". */
  label: string;
  children: React.ReactNode;
}

export const arrowButtonClass =
  "grid size-11 place-items-center rounded-full bg-white text-mood-deep shadow-soft ring-1 ring-line " +
  "cursor-pointer transition-[opacity,transform,background-color] duration-300 hover:bg-tint motion-safe:hover:scale-105";

/** How many copies of the slides are rendered: copy, the real set, copy. */
const SETS = 3;
/** An arrow click's glide: how long, and its curve. It moves the instant you
 *  click and settles softly (ease-out), which reads as light, not heavy. */
const GLIDE_MS = 600;
const GLIDE_EASE = "cubic-bezier(0.25, 1, 0.5, 1)";

/**
 * Endless native scroll-snap carousel: swipe, trackpad and keyboard scrolling
 * work for free, and arrows step one card at a time. After the last card comes
 * the first again, in both directions, with no rewind.
 *
 * How: the slides are rendered three times in a row and the track starts on the
 * middle (real) set. Whenever scrolling settles inside a copy, the track jumps
 * by exactly one set's width to the same spot in the real set; the sets look
 * identical, so the jump is invisible. The copies are hidden from screen
 * readers and inert, so each slide is read and tabbed to once.
 *
 * Arrow clicks glide the row as a GPU-animated layer (a transform, run by the
 * compositor, so busy moments elsewhere on the page can't make it stutter);
 * when it lands, the offset moves into the scroll position in the same frame.
 * Snapping is paused while it glides (it would otherwise fight the motion).
 * Clicking again mid-glide carries on from wherever it is.
 *
 * When every slide fits on screen there is nothing to loop: one set, no arrows.
 * No library, no autoplay.
 */
export function Carousel({ label, children }: CarouselProps) {
  const trackId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const n = slides.length;
  /** Whether the slides overflow the track (and so loop). Measured after mount. */
  const [loop, setLoop] = useState(true);
  const listRef = useRef<HTMLUListElement>(null);
  /** The arrow glide in progress and how far it is going (px; + is forward). */
  const glide = useRef<{ anim: Animation; distance: number } | null>(null);

  /** Width of one full set of slides, gaps included. */
  const setWidth = useCallback(() => {
    const items = trackRef.current?.querySelectorAll<HTMLLIElement>(":scope > ul > li");
    if (!items || items.length < 2 * n) return 0;
    return items[n].offsetLeft - items[0].offsetLeft;
  }, [n]);

  /** If the track rests inside a copy, move it to the same spot in the real set. */
  const recentre = useCallback(() => {
    const el = trackRef.current;
    const w = setWidth();
    if (!el || !w || glide.current) return; // never mid-glide
    if (el.scrollLeft < w * 0.5) el.scrollLeft += w;
    else if (el.scrollLeft > w * 1.5) el.scrollLeft -= w;
  }, [setWidth]);

  /**
   * Ends a running glide where it is now: the distance covered so far moves
   * into the scroll position. Returns the distance it still had to go.
   * `resnap` turns snapping back on: not when another glide follows at once,
   * or the row would snap to the nearest card and the leftover would be
   * counted twice.
   */
  const settle = useCallback((resnap = true) => {
    const g = glide.current;
    const el = trackRef.current;
    const list = listRef.current;
    if (!g || !el || !list) return 0;
    const covered = -new DOMMatrixReadOnly(getComputedStyle(list).transform).m41;
    glide.current = null;
    el.scrollLeft += covered;
    g.anim.cancel();
    if (resnap) el.style.scrollSnapType = "";
    return g.distance - covered;
  }, []);

  // Decide whether to loop, and start on the real set. Before paint, so the
  // first frame already shows the real set (the copy before it starts on the
  // same slide, so even the server-rendered frame looks the same).
  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => {
      const w = setWidth(); // 0 while only one set is rendered
      const overflows = (w || el.scrollWidth) > el.clientWidth + 4;
      setLoop(overflows);
      if (overflows && el.scrollLeft < w * 0.5) el.scrollLeft = w;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [setWidth, loop]);

  // Recentre whenever scrolling settles: on scrollend where supported,
  // otherwise shortly after the last scroll event.
  useEffect(() => {
    const el = trackRef.current;
    if (!el || !loop) return;
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(recentre, 140);
    };
    const settles = "onscrollend" in window ? "scrollend" : "scroll";
    const handler = settles === "scrollend" ? recentre : onScroll;
    el.addEventListener(settles, handler, { passive: true });
    // A swipe, wheel or drag takes over from an arrow glide, where it is.
    const takeOver = () => void settle();
    const inputs = ["wheel", "pointerdown", "touchstart"] as const;
    inputs.forEach((ev) => el.addEventListener(ev, takeOver, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      el.removeEventListener(settles, handler);
      inputs.forEach((ev) => el.removeEventListener(ev, takeOver));
      takeOver();
    };
  }, [loop, recentre, settle]);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    const list = listRef.current;
    const first = list?.querySelector("li");
    if (!el || !list || !first) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const step = dir * (first.getBoundingClientRect().width + gap);

    // Mid-glide: stop where it is and carry on from there.
    const remaining = settle(false);
    recentre(); // a full set of room on both sides before moving
    const distance = remaining + step;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.scrollLeft += distance;
      return;
    }
    // Snapping pauses during the glide: otherwise the browser keeps re-snapping
    // to the card it was on as the row moves, cancelling the motion.
    el.style.scrollSnapType = "none";
    const anim = list.animate(
      [{ transform: "translateX(0)" }, { transform: `translateX(${-distance}px)` }],
      { duration: GLIDE_MS, easing: GLIDE_EASE, fill: "forwards" },
    );
    glide.current = { anim, distance };
    anim.onfinish = () => {
      if (glide.current?.anim !== anim) return;
      // Same frame: the offset becomes the scroll position, then the transform goes.
      glide.current = null;
      el.scrollLeft += distance;
      anim.cancel();
      el.style.scrollSnapType = "";
      recentre();
    };
  };

  const sets = loop ? SETS : 1;
  const real = loop ? 1 : 0;

  return (
    <div className="relative">
      <div
        id={trackId}
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        className="no-scrollbar -mb-6 snap-x snap-mandatory overflow-x-auto pt-4 pb-14"
      >
        <ul ref={listRef} className="flex gap-3">
          {Array.from({ length: sets }, (_, set) =>
            slides.map((slide, i) => {
              const copy = set !== real;
              return (
                <li
                  key={`${set}-${i}`}
                  role={copy ? undefined : "group"}
                  aria-roledescription={copy ? undefined : "slide"}
                  aria-label={copy ? undefined : `${i + 1} of ${n}`}
                  aria-hidden={copy || undefined}
                  inert={copy}
                  className="shrink-0 basis-[64%] snap-start sm:basis-[calc((100%-1.5rem)/2.6)] md:basis-[calc((100%-2.25rem)/3.4)] lg:basis-[calc((100%-3rem)/5)] 2xl:basis-[calc((100%-3.75rem)/6)]"
                >
                  {slide}
                </li>
              );
            }),
          )}
        </ul>
      </div>

      {/* One set of arrows: a centred row on mobile; from md up, centred in the
          page gutter either side of the cards (inside a .shell, which sets --gutter),
          sized to fit it and never past the screen edge. */}
      <div className={`mt-1 flex justify-center gap-3 md:contents ${loop ? "" : "hidden"}`}>
        <button
          type="button"
          aria-controls={trackId}
          aria-label="Previous"
          onClick={() => scroll(-1)}
          className={`${arrowButtonClass} md:absolute md:top-[38%] md:z-10 ${loop ? "" : "md:hidden"} md:size-[var(--arrow)] md:[--arrow:max(1.75rem,calc(var(--gutter,1.5rem)-0.375rem))] md:left-[calc(-1*var(--gutter,1.5rem)+max(2px,(var(--gutter,1.5rem)-var(--arrow))/2))]`}
        >
          <ArrowLeft aria-hidden className="size-5 md:size-4" />
        </button>
        <button
          type="button"
          aria-controls={trackId}
          aria-label="Next"
          onClick={() => scroll(1)}
          className={`${arrowButtonClass} md:absolute md:top-[38%] md:z-10 ${loop ? "" : "md:hidden"} md:size-[var(--arrow)] md:[--arrow:max(1.75rem,calc(var(--gutter,1.5rem)-0.375rem))] md:right-[calc(-1*var(--gutter,1.5rem)+max(2px,(var(--gutter,1.5rem)-var(--arrow))/2))]`}
        >
          <ArrowRight aria-hidden className="size-5 md:size-4" />
        </button>
      </div>
    </div>
  );
}
