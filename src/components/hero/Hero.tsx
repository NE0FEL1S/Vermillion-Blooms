"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MoveLeft, MoveRight, Pause, Play } from "lucide-react";
import { gsap } from "gsap";
import { useMood } from "@/components/providers/MoodProvider";
import { BOUQUETS } from "@/lib/catalog";
import { formatPHP } from "@/lib/format";
import { HERO_ASSETS } from "@/lib/hero-assets";
import { MOODS } from "@/lib/moods";
import { BouquetCloseUp, CloseUpSheet } from "./BouquetCloseUp";
import { CLOSE_UPS } from "./hero-callouts";
import { PetalStorm } from "./petal-storm";

/** Time on each mood while autoplaying: 6 moods × 5s = one 30-second round. */
const AUTOPLAY_MS = 5000;
const pad = (n: number) => String(n).padStart(2, "0");

/** Lowest catalogue price per mood, for the "From ₱…" note. */
const FROM_PRICE = Object.fromEntries(
  MOODS.map((m) => [m.id, Math.min(...BOUQUETS.filter((b) => b.moodId === m.id).map((b) => b.price))]),
);

/** The catalogue bouquet each hero mood shows (same id), for the close-up card. */
const PRODUCT = Object.fromEntries(
  MOODS.map((m) => {
    const b = BOUQUETS.find((x) => x.id === m.id)!;
    return [m.id, { id: b.id, name: b.name, price: b.price }];
  }),
);
const ratio = (a: { bouquet: { width: number; height: number } }) => (a.bouquet.width / a.bouquet.height).toFixed(4);

const reducedQuery = "(prefers-reduced-motion: reduce)";
function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(reducedQuery);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  );
}

/**
 * Full-screen hero: one scene per mood, a centred floating bouquet, editorial
 * copy left, notes right. Changing mood sends a gust of the next flower's
 * petals across the screen while the bouquet and copy swap underneath.
 * Arrows, colour dots, swipe/drag and ← → keys change mood; it also advances on
 * its own until the visitor takes over (with a pause button, WCAG 2.2.2).
 * Reduced motion: no petals, no autoplay, a plain cross-fade.
 */
export function Hero() {
  const { mood, index, total, setMood } = useMood();
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
  /** Autoplay steps taken; it stops after one full round, back where it began. */
  const autoSteps = useRef(0);
  const engineRef = useRef<PetalStorm | null>(null);
  const busyRef = useRef(false);
  const indexRef = useRef(index);

  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  const [announce, setAnnounce] = useState("");
  /** Labelled close-up of the bouquet (click / tap the bouquet). */
  const [closeUp, setCloseUp] = useState(false);
  const swipedAt = useRef(0);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  // Petal engine: only with motion allowed. Loads the current mood's petals
  // first and the rest once the page is idle.
  useEffect(() => {
    const back = backRef.current;
    const front = frontRef.current;
    if (reduced || !back || !front) return;
    const engine = new PetalStorm(back, front, HERO_ASSETS, MOODS[indexRef.current].id);
    engineRef.current = engine;
    void engine.load(MOODS[indexRef.current].id).then(() => engine.setActive(true));
    const idle = window.setTimeout(() => MOODS.forEach((m) => void engine.load(m.id)), 2500);
    const onResize = () => engine.resize();
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(idle);
      window.removeEventListener("resize", onResize);
      engine.destroy();
      engineRef.current = null;
    };
  }, [reduced]);

  // Follow mood changes made outside a transition (e.g. ?mood= on load).
  useEffect(() => {
    if (!busyRef.current) engineRef.current?.setAmbient(mood.id);
  }, [mood.id]);

  // Pause petals and autoplay while the hero is off-screen or the tab is hidden.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let inView = true;
    const update = () => {
      const on = inView && document.visibilityState === "visible";
      setVisible(on);
      engineRef.current?.setActive(on);
    };
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const go = useCallback(
    (target: number, dir: 1 | -1) => {
      const from = indexRef.current;
      const scope = sectionRef.current;
      if (busyRef.current || target === from || !scope) return;
      const next = MOODS[target];
      setCloseUp(false);

      if (reduced) {
        setMood(next.id);
        return;
      }

      busyRef.current = true;
      engineRef.current?.storm(next.id, dir);
      const texts = scope.querySelectorAll("[data-hero-text]");
      const outgoing = layerRefs.current[from];
      const incoming = layerRefs.current[target];
      const bgOut = bgRefs.current[from];
      const bgIn = bgRefs.current[target];

      // Only transforms and opacity are animated (GPU-composited, no repaints).
      // GSAP holds both scene backgrounds inline until the new one is opaque,
      // then hands back to the classes.
      gsap
        .timeline({
          onComplete: () => {
            busyRef.current = false;
            gsap.set([outgoing, incoming, bgOut, bgIn], { clearProps: "all" });
          },
        })
        .set(bgOut, { autoAlpha: 1, zIndex: 0 }, 0)
        .set(bgIn, { autoAlpha: 0, zIndex: 1 }, 0)
        .to(bgIn, { autoAlpha: 1, duration: 1.1, ease: "sine.inOut" }, 0.2)
        .to(texts, { autoAlpha: 0, y: -14, duration: 0.38, ease: "power2.in", stagger: 0.025 }, 0)
        .to(
          outgoing,
          { autoAlpha: 0, scale: 0.92, xPercent: -dir * 10, rotation: -dir * 3, duration: 0.45, ease: "power2.in" },
          0.1,
        )
        .set(incoming, { autoAlpha: 0, scale: 1.05, xPercent: dir * 12, rotation: dir * 4 }, 0)
        // Swap mid-gust, while the copy is hidden.
        .call(() => setMood(next.id), [], 0.55)
        .to(incoming, { autoAlpha: 1, scale: 1, xPercent: 0, rotation: 0, duration: 1.05, ease: "power3.out" }, 0.6)
        .fromTo(
          texts,
          { autoAlpha: 0, y: 22 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.06, immediateRender: false },
          0.8,
        );
    },
    [reduced, setMood],
  );

  /** Visitor-driven change: stops autoplay and announces the new mood. */
  const userGo = useCallback(
    (target: number, dir: 1 | -1) => {
      if (busyRef.current) return;
      setPlaying(false);
      go(target, dir);
      setAnnounce(`${MOODS[target].name}, mood ${target + 1} of ${total}`);
    },
    [go, total],
  );
  const step = useCallback(
    (dir: 1 | -1) => userGo((indexRef.current + dir + total) % total, dir),
    [userGo, total],
  );

  const autoplaying = playing && !reduced && visible && !closeUp;

  // Autoplay: one full round (ending on the mood it started from), then stop.
  useEffect(() => {
    if (!playing || reduced || !visible || closeUp) return;
    const t = window.setTimeout(() => {
      autoSteps.current += 1;
      go((index + 1) % total, 1);
      if (autoSteps.current >= total) setPlaying(false);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [playing, reduced, visible, closeUp, index, total, go]);

  // ← → keys while the hero is on screen (ignored in fields and open dialogs).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && closeUp) {
        setCloseUp(false);
        return;
      }
      if (!visible || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, dialog, [contenteditable=true], [role=slider]")) return;
      if (document.querySelector("dialog[open]")) return;
      if (!sectionRef.current?.contains(t) && t !== document.body) return;
      e.preventDefault();
      step(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, step, closeUp]);

  // Swipe / drag: a mostly-horizontal move of 60px+ changes mood.
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    // Swipes may start on the bouquet (it is a button) but not on other controls.
    if ((e.target as HTMLElement).closest("a, button:not([data-bouquet])")) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      swipedAt.current = performance.now(); // so the bouquet's click after a swipe is ignored
      step(dx < 0 ? 1 : -1);
    }
  };

  // Gentle parallax toward the mouse (CSS vars; transforms are motion-safe only).
  const parallaxFrame = useRef(0);
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || reduced) return;
    const el = sectionRef.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(parallaxFrame.current);
    parallaxFrame.current = requestAnimationFrame(() => {
      el.style.setProperty("--px", ((clientX / window.innerWidth) * 2 - 1).toFixed(3));
      el.style.setProperty("--py", ((clientY / window.innerHeight) * 2 - 1).toFixed(3));
    });
  };

  const notes = [
    ["In the bouquet", mood.notes.bouquet],
    ["The feeling", mood.notes.feeling],
    ["Perfect for", mood.notes.perfectFor],
    ["From", formatPHP(FROM_PRICE[mood.id])],
  ] as const;

  return (
    <section
      ref={sectionRef}
      id="top"
      data-mood={mood.id}
      aria-roledescription="carousel"
      aria-label="Bouquets by mood"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (drag.current = null)}
      onPointerMove={onPointerMove}
      onClick={(e) => {
        if (closeUp && !(e.target as HTMLElement).closest("[data-closeup]")) setCloseUp(false);
      }}
      className="hero-scene relative isolate flex min-h-svh touch-pan-y flex-col overflow-hidden text-hero-fg transition-colors duration-700 select-none [--bq-h:min(74svh,54rem)] [--bq-w:min(36vw,calc(var(--bq-h)*0.84))]"
      style={{ "--autoplay-ms": `${AUTOPLAY_MS}ms` } as React.CSSProperties}
    >
      {/* Scene: one layer per mood (data-mood gives each its own colours), so a
          mood change cross-fades two layers instead of recolouring the page. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        {MOODS.map((m, i) => (
          <div
            key={m.id}
            data-mood={m.id}
            ref={(el) => {
              bgRefs.current[i] = el;
            }}
            className={`absolute inset-0 bg-[radial-gradient(ellipse_70%_65%_at_50%_48%,var(--hero-glow),var(--hero-bg)_55%,var(--hero-edge)_120%)] motion-reduce:transition-[opacity,visibility] motion-reduce:duration-700 ${
              i === index ? "opacity-100" : "invisible opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Ghost word behind the bouquet. */}
      {/* Positioning lives on the wrapper: GSAP animates the inner word's transform. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-[46%] z-0 -translate-y-1/2 text-center transition-[filter] duration-500 motion-safe:translate-x-[calc(var(--px,0)*18px)] motion-safe:transition-[translate,filter] motion-safe:duration-700 max-lg:top-[30%] ${closeUp ? "blur-[6px]" : ""}`}
      >
        <p
          data-hero-text
          className="font-display text-[clamp(6rem,21vw,22rem)] leading-none font-medium whitespace-nowrap text-hero-fg/[0.05] italic"
        >
          {mood.ghost}
        </p>
      </div>

      <canvas ref={backRef} aria-hidden className="pointer-events-none absolute inset-0 z-[1] size-full" />

      <div className="shell relative flex flex-1 flex-col pt-[5.25rem] pb-28 lg:grid lg:grid-cols-[1fr_var(--bq-w)_1fr] lg:items-center lg:gap-10 lg:pt-24 lg:pb-24">
        {/* Bouquet stage: all six stacked, the active one shown. */}
        <div
          className={`relative order-1 mx-auto h-[40svh] w-full max-w-md transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:order-none lg:col-start-2 lg:row-start-1 lg:h-[var(--bq-h)] lg:max-w-none ${
            closeUp ? "z-[5] motion-safe:scale-[1.06]" : "z-[2]"
          }`}
        >
          {/* Soft floor shadow: static, so it costs nothing while bouquets animate. */}
          <div aria-hidden className="absolute bottom-[3%] left-1/2 h-[7%] w-[50%] -translate-x-1/2 rounded-[50%] bg-black/20 blur-2xl" />
          <div className="absolute inset-0 motion-safe:translate-x-[calc(var(--px,0)*-14px)] motion-safe:translate-y-[calc(var(--py,0)*-10px)] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out">
            {MOODS.map((m, i) => {
              const asset = HERO_ASSETS[m.id];
              const active = i === index;
              return (
                <div
                  key={m.id}
                  ref={(el) => {
                    layerRefs.current[i] = el;
                  }}
                  aria-hidden={!active}
                  className={`absolute inset-0 will-change-transform motion-reduce:transition-[opacity,visibility] motion-reduce:duration-700 ${
                    active ? "opacity-100" : "invisible opacity-0"
                  }`}
                >
                  <div className="relative size-full [container-type:size] motion-safe:animate-[bouquet-float_7s_ease-in-out_infinite]">
                    {/* Box with the image's exact proportions, so label positions
                        (percent of the image) land on the right part of it. */}
                    <div
                      data-closeup
                      className="absolute top-1/2 left-1/2 -translate-1/2"
                      style={{
                        width: `min(100cqw, calc(100cqh * ${ratio(asset)}))`,
                        height: `min(100cqh, calc(100cqw / ${ratio(asset)}))`,
                      }}
                    >
                      <Image
                        src={asset.bouquet.src}
                        alt={active ? m.imageAlt : ""}
                        fill
                        preload={i === 0}
                        loading="eager"
                        fetchPriority={i === 0 ? "high" : "low"}
                        sizes="(min-width: 1024px) 36vw, 90vw"
                        draggable={false}
                        className="object-contain"
                      />
                      {active && (
                        <>
                          <button
                            type="button"
                            data-bouquet
                            aria-expanded={closeUp}
                            aria-controls="bouquet-close-up bouquet-close-up-sheet"
                            aria-label={closeUp ? `Close the close-up of ${m.name}` : `Look closer at ${m.name}`}
                            onClick={() => {
                              if (performance.now() - swipedAt.current < 400) return;
                              setPlaying(false);
                              setCloseUp((o) => !o);
                            }}
                            className="absolute inset-[6%] cursor-zoom-in rounded-[40%] aria-expanded:cursor-zoom-out"
                          />
                          {/* Hint: a soft pulse on the blooms until opened. */}
                          <span
                            aria-hidden
                            className={`pointer-events-none absolute grid size-6 -translate-1/2 place-items-center transition-opacity duration-300 ${closeUp ? "opacity-0" : "opacity-100"}`}
                            style={{ left: `${CLOSE_UPS[m.id].parts[0].x}%`, top: `${CLOSE_UPS[m.id].parts[0].y}%` }}
                          >
                            <span className="absolute size-full rounded-full bg-white/50 motion-safe:animate-ping" />
                            <span className="size-2.5 rounded-full bg-white shadow-[0_1px_4px_rgb(0_0_0/0.35)]" />
                          </span>
                          <BouquetCloseUp closeUp={CLOSE_UPS[m.id]} open={closeUp} product={PRODUCT[m.id]} />
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Copy */}
        <div
          className={`relative z-[4] order-2 mt-4 transition-[opacity,filter] duration-500 lg:order-none lg:col-start-1 lg:row-start-1 lg:mt-0 ${closeUp ? "pointer-events-none opacity-15 blur-[5px] lg:opacity-55" : ""}`}
        >
          <p data-hero-text className="flex items-center gap-4 text-[0.7rem] font-semibold tracking-[0.28em] text-hero-accent uppercase">
            <span className="font-display text-base tracking-normal">{pad(index + 1)}</span>
            <span aria-hidden className="h-px w-10 bg-current opacity-60" />
            {mood.name}
          </p>
          <h1
            id="hero-title"
            data-hero-text
            className="mt-4 font-display text-[clamp(2.75rem,4.6vw,6.25rem)] leading-[0.92] font-medium tracking-[0.01em] text-balance uppercase lg:mt-6"
          >
            {mood.headline.lead}
            <em className="mt-1 block text-[1.08em] tracking-normal text-hero-accent normal-case lg:mt-2">
              {mood.headline.accent}
            </em>
          </h1>
          <p data-hero-text className="mt-4 max-w-[30ch] text-base leading-relaxed text-hero-muted lg:mt-6 lg:text-lg">
            {mood.line}
          </p>
          <a
            data-hero-text
            href="#bouquets"
            className="group/cta mt-6 inline-flex min-h-11 items-center gap-4 text-xs font-bold tracking-[0.24em] uppercase lg:mt-9"
          >
            Send this mood
            <span aria-hidden className="relative h-px w-12 bg-current transition-[width] duration-500 group-hover/cta:w-16">
              <span className="absolute -top-[3px] right-0 size-[7px] rotate-45 border-t border-r border-current" />
            </span>
          </a>
        </div>

        {/* Notes */}
        <dl
          className={`relative z-[4] hidden justify-self-end transition-[opacity,filter] duration-500 lg:col-start-3 lg:row-start-1 lg:block lg:w-full lg:max-w-[15rem] ${closeUp ? "pointer-events-none opacity-55 blur-[5px]" : ""}`}
        >
          {notes.map(([term, value]) => (
            <div key={term} data-hero-text className="border-t border-current/15 py-4 text-right first:border-t-0 first:pt-0">
              <dt className="text-[0.65rem] font-semibold tracking-[0.24em] text-hero-muted uppercase">{term}</dt>
              <dd className="mt-1.5 font-display text-lg leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <canvas ref={frontRef} aria-hidden className="pointer-events-none absolute inset-0 z-[3] size-full" />

      {/* Bottom bar: counter · arrows and mood dots · scroll cue */}
      <div className="shell absolute inset-x-0 bottom-0 z-[4] flex items-end justify-between gap-4 pb-5 lg:pb-7">
        <div className="flex items-center gap-3">
          <p className="font-display text-hero-muted">
            <span className="text-3xl text-hero-fg lg:text-4xl">{pad(index + 1)}</span>
            <span aria-hidden className="mx-2">/</span>
            <span className="sr-only">of</span>
            <span className="text-lg">{pad(total)}</span>
          </p>
          {!reduced && (
            <button
              type="button"
              onClick={() => {
                if (!playing) autoSteps.current = 0;
                setPlaying(!playing);
              }}
              aria-label={playing ? "Pause mood slideshow" : "Play mood slideshow"}
              className="grid size-9 place-items-center rounded-full text-hero-muted ring-1 ring-current/25 transition-colors hover:text-hero-fg"
            >
              {playing ? <Pause aria-hidden className="size-3.5" /> : <Play aria-hidden className="size-3.5" />}
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 sm:gap-3 lg:absolute lg:bottom-7 lg:left-1/2 lg:-translate-x-1/2" role="group" aria-label="Choose a mood">
          <button type="button" onClick={() => step(-1)} aria-label="Previous mood" className="hidden h-11 w-12 place-items-center sm:grid rounded-full transition-transform motion-safe:hover:-translate-x-1">
            <MoveLeft aria-hidden strokeWidth={1.25} className="size-7" />
          </button>
          <ul className="flex items-center">
            {MOODS.map((m, i) => {
              const active = i === index;
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    aria-label={m.name}
                    aria-pressed={active}
                    onClick={() => userGo(i, i > indexRef.current ? 1 : -1)}
                    className="group/line grid h-11 place-items-center px-1 sm:px-1.5"
                  >
                    {/* A white line per mood (white in every scene); the current
                        one is longer and, while autoplay waits on it, fills up
                        like a progress bar. */}
                    <span
                      className={`relative block h-0.5 overflow-hidden rounded-full shadow-[0_0_3px_rgb(0_0_0/0.2)] transition-[width,background-color] duration-500 ${
                        active ? "w-9 bg-white/35 sm:w-14" : "w-5 bg-white/45 group-hover/line:bg-white/80 sm:w-8"
                      }`}
                    >
                      {active && (
                        <span
                          key={`${index}-${autoplaying}`}
                          className={`absolute inset-0 origin-left rounded-full bg-white ${
                            autoplaying ? "animate-[line-fill_var(--autoplay-ms)_linear_both]" : ""
                          }`}
                        />
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <button type="button" onClick={() => step(1)} aria-label="Next mood" className="hidden h-11 w-12 place-items-center sm:grid rounded-full transition-transform motion-safe:hover:translate-x-1">
            <MoveRight aria-hidden strokeWidth={1.25} className="size-7" />
          </button>
        </div>

        <a href="#discover" className="group/scroll hidden items-center gap-3 text-[0.65rem] font-semibold tracking-[0.28em] text-hero-muted uppercase transition-colors hover:text-hero-fg md:flex">
          Scroll to bloom
          <span aria-hidden className="relative h-10 w-px overflow-hidden bg-current/25">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-current motion-safe:animate-[scroll-cue_2.2s_ease-in-out_infinite]" />
          </span>
        </a>
      </div>

      <CloseUpSheet
        closeUp={CLOSE_UPS[mood.id]}
        open={closeUp}
        product={PRODUCT[mood.id]}
        onClose={() => setCloseUp(false)}
      />

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </section>
  );
}
