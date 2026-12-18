"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { MoveLeft, MoveRight } from "lucide-react";
import { gsap } from "gsap";
import { useMood } from "@/components/providers/MoodProvider";
import { BOUQUETS } from "@/lib/catalog";
import { formatPHP } from "@/lib/format";
import { HERO_ASSETS, SCENE_ASSETS, SIGNATURE_ASSET } from "@/lib/hero-assets";
import { INTRO_KEY, shouldPlayIntro } from "@/lib/intro";
import { isMood, MOODS, SCENES } from "@/lib/moods";
import { SHOP_HREF } from "@/lib/site";
import { BouquetCloseUp, CloseUpSheet } from "./BouquetCloseUp";
import { CLOSE_UPS } from "./hero-callouts";
import { PetalStorm } from "./petal-storm";

/** First-visit flip-through: time on each mood before the next one. Long
 *  enough for each bouquet to settle and be seen before it moves on. */
const FLIP_MS = 2200;
/** Speed of the flip-through's swaps relative to a visitor's own (1 = full). */
const FLIP_SWAP_SPEED = 0.6;
/** Extra time on Pink Peonies, the opening scene, while the hero fades in. */
const OPEN_HOLD_MS = 800;
const pad = (n: number) => String(n).padStart(2, "0");
const SIGNATURE_BOUQUET = SIGNATURE_ASSET.bouquet;

/** Lowest catalogue price per mood, for the "From ₱…" note. */
const FROM_PRICE = Object.fromEntries(
  MOODS.map((m) => [
    m.id,
    Math.min(...BOUQUETS.filter((b) => b.moodId === m.id).map((b) => b.price)),
  ]),
);

/** The catalogue bouquet each hero mood shows (same id), for the close-up card. */
const PRODUCT = Object.fromEntries(
  MOODS.map((m) => {
    const b = BOUQUETS.find((x) => x.id === m.id)!;
    return [m.id, { id: b.id, name: b.name, price: b.price }];
  }),
);
const ratio = (a: { bouquet: { width: number; height: number } }) =>
  (a.bouquet.width / a.bouquet.height).toFixed(4);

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
 * Full-screen hero. Scene 0 is Signature, the landing scene: the brand's blush,
 * our pink rose bouquet bleeding off the bottom-right corner. Scenes 1–6 are the
 * moods, each a centred floating bouquet with notes on the right.
 *
 * First visit: after a short beat the six moods flip by (about a second each)
 * and the hero comes back to rest on Signature with a gust of petals. Any
 * click, key, wheel or scroll, or the Skip button, ends it at once. After that
 * the hero only changes when the visitor asks: arrows, the indicator lines,
 * swipe/drag and ← → keys. Changing scene sends a gust of the next flower's
 * petals across while the bouquet and copy swap underneath.
 * Reduced motion: no intro, no petals, a plain cross-fade.
 */
export function Hero() {
  const { scene, index, total, setScene } = useMood();
  const reduced = useReducedMotion();
  const mood = isMood(scene) ? scene : null;

  const sectionRef = useRef<HTMLElement>(null);
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);
  /** One layer per scene, in SCENES order (0 = Signature). */
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const engineRef = useRef<PetalStorm | null>(null);
  const busyRef = useRef(false);
  const indexRef = useRef(index);

  /** True while the first-visit flip-through runs. */
  const [intro, setIntro] = useState(false);
  const introRef = useRef(false);
  const [visible, setVisible] = useState(true);
  const [announce, setAnnounce] = useState("");
  /** Labelled close-up of the bouquet (click / tap the bouquet; moods only). */
  const [closeUp, setCloseUp] = useState(false);
  const swipedAt = useRef(0);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);
  useEffect(() => {
    introRef.current = intro;
  }, [intro]);

  // Petal engine: only with motion allowed. Loads the current scene's petals
  // first and the rest once the page is idle.
  useEffect(() => {
    const back = backRef.current;
    const front = frontRef.current;
    if (reduced || !back || !front) return;
    const first = SCENES[indexRef.current].id;
    const engine = new PetalStorm(back, front, SCENE_ASSETS, first);
    engineRef.current = engine;
    void engine.load(first).then(() => engine.setActive(true));
    const idle = window.setTimeout(
      () => SCENES.forEach((sc) => void engine.load(sc.id)),
      1500,
    );
    const onResize = () => engine.resize();
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(idle);
      window.removeEventListener("resize", onResize);
      engine.destroy();
      engineRef.current = null;
    };
  }, [reduced]);

  // Follow scene changes made outside a transition (e.g. ?mood= on load).
  useEffect(() => {
    if (!busyRef.current) engineRef.current?.setAmbient(scene.id);
  }, [scene.id]);

  // Pause petals while the hero is off-screen or the tab is hidden.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let inView = true;
    const update = () => {
      const on = inView && document.visibilityState === "visible";
      setVisible(on);
      engineRef.current?.setActive(on);
      // Scrolled away or switched tabs mid-intro: end it, quietly back home.
      if (!on && introRef.current) {
        setIntro(false);
        setScene("signature");
      }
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
  }, [setScene]);

  /**
   * Change scene. `fast` is the flip-through's quick swap: a shorter cross-fade
   * with the petals simply changing over, instead of a full gust.
   */
  const go = useCallback(
    (target: number, dir: 1 | -1, fast = false) => {
      const from = indexRef.current;
      const scope = sectionRef.current;
      if (busyRef.current || target === from || !scope) return;
      const next = SCENES[target];
      setCloseUp(false);

      if (reduced) {
        setScene(next.id);
        return;
      }

      busyRef.current = true;
      if (fast) engineRef.current?.setAmbient(next.id);
      else engineRef.current?.storm(next.id, dir);
      const k = fast ? FLIP_SWAP_SPEED : 1;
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
        .to(
          bgIn,
          { autoAlpha: 1, duration: 1.1 * k, ease: "sine.inOut" },
          0.2 * k,
        )
        .to(
          texts,
          {
            autoAlpha: 0,
            y: -14,
            duration: 0.38 * k,
            ease: "power2.in",
            stagger: 0.025 * k,
          },
          0,
        )
        .to(
          outgoing,
          {
            autoAlpha: 0,
            scale: 0.92,
            xPercent: -dir * 10,
            rotation: -dir * 3,
            duration: 0.45 * k,
            ease: "power2.in",
          },
          0.1 * k,
        )
        .set(
          incoming,
          { autoAlpha: 0, scale: 1.05, xPercent: dir * 12, rotation: dir * 4 },
          0,
        )
        // Swap mid-gust, while the copy is hidden.
        .call(() => setScene(next.id), [], 0.55 * k)
        .to(
          incoming,
          {
            autoAlpha: 1,
            scale: 1,
            xPercent: 0,
            rotation: 0,
            duration: 1.05 * k,
            ease: "power3.out",
          },
          0.6 * k,
        )
        .fromTo(
          texts,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8 * k,
            ease: "power3.out",
            stagger: 0.06 * k,
            immediateRender: false,
          },
          0.8 * k,
        );
    },
    [reduced, setScene],
  );

  /** Visitor-driven change: ends the intro and announces the new scene. */
  const userGo = useCallback(
    (target: number, dir: 1 | -1) => {
      if (busyRef.current) return;
      setIntro(false);
      go(target, dir);
      const s = SCENES[target];
      setAnnounce(
        target === 0
          ? `${s.name}, home`
          : `${s.name}, mood ${target} of ${MOODS.length}`,
      );
    },
    [go],
  );
  const step = useCallback(
    (dir: 1 | -1) => userGo((indexRef.current + dir + total) % total, dir),
    [userGo, total],
  );

  // First visit only (decided with the <head> script, lib/intro.ts): the hero
  // has opened on Pink Peonies with its foreground hidden. Once the bouquets
  // are decoded, fade it in and start the flip-through, so a flip never lands
  // on an empty stage.
  useEffect(() => {
    const html = document.documentElement;
    if (reduced || !shouldPlayIntro()) {
      delete html.dataset.intro;
      return;
    }
    let cancelled = false;
    let revealTimer = 0;
    void (async () => {
      const imgs = Array.from(
        sectionRef.current?.querySelectorAll<HTMLImageElement>(
          "img[data-scene-img]",
        ) ?? [],
      );
      await Promise.race([
        Promise.allSettled(imgs.map((img) => img.decode())),
        new Promise((resolve) => window.setTimeout(resolve, 2500)),
      ]);
      if (cancelled) return;
      try {
        localStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* storage blocked: it may replay next visit, which is harmless */
      }
      html.dataset.intro = "reveal";
      revealTimer = window.setTimeout(() => {
        if (html.dataset.intro === "reveal") delete html.dataset.intro;
      }, 900);
      // Scrolled past the hero while it loaded: skip straight to Signature.
      if ((sectionRef.current?.getBoundingClientRect().bottom ?? 0) <= 0) {
        setScene("signature");
        return;
      }
      setIntro(true);
    })();
    return () => {
      cancelled = true;
      window.clearTimeout(revealTimer);
    };
  }, [reduced, setScene]);

  // The flip-through itself: Pink Peonies (held a little longer while the hero
  // fades in) → the other moods → Signature, where it stops.
  useEffect(() => {
    if (!intro || !visible) return;
    const t = window.setTimeout(
      () => {
        const target = (index + 1) % total;
        go(target, 1, target !== 0); // the landing on Signature gets the full gust
        if (target === 0) setIntro(false);
      },
      index === 1 ? FLIP_MS + OPEN_HOLD_MS : FLIP_MS,
    );
    return () => window.clearTimeout(t);
  }, [intro, visible, index, total, go]);

  // Any click, key, wheel or touch ends the intro. On a hero control, that
  // control decides where to go; anywhere else, the hero returns to Signature.
  useEffect(() => {
    if (!intro) return;
    const end = (e: Event) => {
      setIntro(false);
      const t = e.target as HTMLElement | null;
      if (t?.closest?.("#top a, #top button")) return;
      if (indexRef.current !== 0) {
        window.setTimeout(() => go(0, -1), busyRef.current ? 500 : 0);
      }
    };
    const opts = { passive: true, once: true } as const;
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    events.forEach((ev) => window.addEventListener(ev, end, opts));
    return () => events.forEach((ev) => window.removeEventListener(ev, end));
  }, [intro, go]);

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
      if (
        t.closest(
          "input, textarea, select, dialog, [contenteditable=true], [role=slider]",
        )
      )
        return;
      if (document.querySelector("dialog[open]")) return;
      if (!sectionRef.current?.contains(t) && t !== document.body) return;
      e.preventDefault();
      step(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, step, closeUp]);

  // Swipe / drag: a mostly-horizontal move of 60px+ changes scene.
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    // Swipes may start on the bouquet (it is a button) but not on other controls.
    if ((e.target as HTMLElement).closest("a, button:not([data-bouquet])"))
      return;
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
      el.style.setProperty(
        "--px",
        ((clientX / window.innerWidth) * 2 - 1).toFixed(3),
      );
      el.style.setProperty(
        "--py",
        ((clientY / window.innerHeight) * 2 - 1).toFixed(3),
      );
    });
  };

  const notes = mood
    ? ([
        ["In the bouquet", mood.notes.bouquet],
        ["The feeling", mood.notes.feeling],
        ["Perfect for", mood.notes.perfectFor],
        ["From", formatPHP(FROM_PRICE[mood.id])],
      ] as const)
    : null;

  const signatureActive = index === 0;
  /** The current line fills like a progress bar while the flip-through waits on it. */
  const filling = intro && visible && index !== 0;
  const lineColor = (pct: number) =>
    `color-mix(in srgb, var(--hero-line) ${pct}%, transparent)`;

  return (
    <section
      ref={sectionRef}
      id="top"
      data-mood={scene.id}
      aria-roledescription="carousel"
      aria-label="Bouquets by mood"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (drag.current = null)}
      onPointerMove={onPointerMove}
      onClick={(e) => {
        if (closeUp && !(e.target as HTMLElement).closest("[data-closeup]"))
          setCloseUp(false);
      }}
      className="hero-scene relative isolate flex min-h-[calc(100svh+var(--tuck))] touch-pan-y flex-col overflow-hidden text-hero-fg transition-colors duration-700 select-none [--tuck:1rem] [--bq-h:min(74svh,54rem)] [--bq-w:min(36vw,calc(var(--bq-h)*0.84))]"
      style={
        {
          "--flip-ms": `${FLIP_MS}ms`,
          "--sig-ar": `${SIGNATURE_BOUQUET.width} / ${SIGNATURE_BOUQUET.height}`,
          "--sig-r": SIGNATURE_BOUQUET.width / SIGNATURE_BOUQUET.height,
        } as React.CSSProperties
      }
    >
      {/* Scene: one layer per scene (data-mood gives each its own colours), so a
          change cross-fades two layers instead of recolouring the page. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        {SCENES.map((s, i) => (
          <div
            key={s.id}
            data-mood={s.id}
            data-hero-bg={s.id}
            ref={(el) => {
              bgRefs.current[i] = el;
            }}
            className={`absolute inset-0 motion-reduce:transition-[opacity,visibility] motion-reduce:duration-700 ${
              s.id === "signature"
                ? "bg-[radial-gradient(ellipse_45%_60%_at_78%_60%,color-mix(in_srgb,var(--hero-edge)_70%,transparent),transparent_70%),linear-gradient(100deg,var(--hero-glow)_0%,var(--hero-glow)_22%,var(--hero-bg)_55%,var(--hero-edge)_100%)]"
                : "bg-[radial-gradient(ellipse_70%_65%_at_50%_48%,var(--hero-glow),var(--hero-bg)_55%,var(--hero-edge)_120%)]"
            } ${i === index ? "opacity-100" : "invisible opacity-0"}`}
          />
        ))}
      </div>

      {/* Ghost word behind the bouquet. */}
      {/* Positioning lives on the wrapper: GSAP animates the inner word's transform. */}
      <div
        aria-hidden
        className={`hero-fg pointer-events-none absolute inset-x-0 top-[46%] z-0 -translate-y-1/2 text-center transition-[filter] duration-500 motion-safe:translate-x-[calc(var(--px,0)*18px)] motion-safe:transition-[translate,filter] motion-safe:duration-700 max-lg:top-[30%] ${closeUp ? "blur-[6px]" : ""}`}
      >
        <p
          data-hero-text
          className="font-display text-[clamp(6rem,21vw,22rem)] leading-none font-medium whitespace-nowrap text-hero-fg/[0.05] italic"
        >
          {scene.ghost}
        </p>
      </div>

      <canvas
        ref={backRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] size-full"
      />

      {/* Signature bouquet: a photo on soft pink silk, feathered on its left and
          top edges so it melts into the scene. Cropped on purpose, it rises from
          the bottom-right corner, close beside the copy, as in the reference: on
          desktop it fills the hero from just below the nav down, and starts about
          halfway across. The outer box holds position and proportions; GSAP
          animates (and clears) the inner layer. */}
      <div
        className="hero-fg pointer-events-none absolute right-0 bottom-0 z-[2] aspect-[var(--sig-ar)] h-[54svh] sm:h-[62svh] lg:top-[5.5rem] lg:aspect-auto lg:h-auto lg:w-[min(54vw,calc((100svh-4.5rem)*var(--sig-r)))]"
      >
        <div
          ref={(el) => {
            layerRefs.current[0] = el;
          }}
          aria-hidden={!signatureActive}
          className={`absolute inset-0 will-change-transform motion-reduce:transition-[opacity,visibility] motion-reduce:duration-700 ${
            signatureActive ? "opacity-100" : "invisible opacity-0"
          }`}
        >
          <div className="relative size-full motion-safe:translate-x-[calc(var(--px,0)*-8px)] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out">
            <Image
              data-scene-img
              src={SIGNATURE_BOUQUET.src}
              alt={signatureActive ? SCENES[0].imageAlt : ""}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 55vw, 90vw"
              draggable={false}
              className="object-cover object-left-top [mask-image:linear-gradient(to_right,transparent,black_28%),linear-gradient(to_bottom,transparent,black_12%)] [mask-composite:intersect]"
            />
          </div>
        </div>
      </div>

      <div className="hero-fg shell relative flex flex-1 flex-col pt-[5.25rem] pb-[calc(8rem+var(--tuck))] lg:grid lg:grid-cols-[1fr_var(--bq-w)_1fr] lg:items-center lg:gap-10 lg:pt-24 lg:pb-[calc(7rem+var(--tuck))]">
        {/* Mood bouquet stage: all six stacked, the active one shown. */}
        <div
          className={`relative order-1 mx-auto w-full max-w-md transition-transform ${mood ? "h-[40svh]" : "h-0 lg:h-auto"} duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:order-none lg:col-start-2 lg:row-start-1 lg:h-[var(--bq-h)] lg:max-w-none ${
            closeUp ? "z-[5] motion-safe:scale-[1.06]" : "z-[2]"
          }`}
        >
          {/* Soft floor shadow, for the moods only. */}
          <div
            aria-hidden
            className={`absolute bottom-[3%] left-1/2 h-[7%] w-[50%] -translate-x-1/2 rounded-[50%] bg-black/20 blur-2xl transition-opacity duration-700 ${mood ? "opacity-100" : "opacity-0"}`}
          />
          <div className="absolute inset-0 motion-safe:translate-x-[calc(var(--px,0)*-14px)] motion-safe:translate-y-[calc(var(--py,0)*-10px)] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out">
            {MOODS.map((m, n) => {
              const i = n + 1; // scene index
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
                        data-scene-img
                        src={asset.bouquet.src}
                        alt={active ? m.imageAlt : ""}
                        fill
                        loading="eager"
                        fetchPriority="low"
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
                            aria-label={
                              closeUp
                                ? `Close the close-up of ${m.name}`
                                : `Look closer at ${m.name}`
                            }
                            onClick={() => {
                              if (performance.now() - swipedAt.current < 400)
                                return;
                              setIntro(false);
                              setCloseUp((o) => !o);
                            }}
                            className="absolute inset-[6%] cursor-pointer rounded-[40%]"
                          />
                          <BouquetCloseUp
                            closeUp={CLOSE_UPS[m.id]}
                            open={closeUp}
                            product={PRODUCT[m.id]}
                          />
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
          className={`relative z-[4] order-2 mt-4 transition-[opacity,filter] duration-500 lg:order-none lg:col-start-1 lg:row-start-1 lg:mt-0 ${mood ? "" : "sig-copy max-w-[21rem] sm:max-w-[30rem] lg:col-span-2"} ${closeUp ? "pointer-events-none opacity-15 blur-[5px] lg:opacity-55" : ""}`}
        >
          <p
            data-hero-text
            className={`flex items-center gap-4 text-[0.7rem] font-semibold tracking-[0.28em] text-hero-accent uppercase ${mood ? "" : "sig-eyebrow"}`}
          >
            {mood && (
              <span className="font-display text-base tracking-normal">
                {pad(index)}
              </span>
            )}
            <span aria-hidden className="sig-rule h-px w-10 bg-current opacity-60" />
            {mood ? mood.name : "Fresh flowers · Cebu City"}
          </p>
          {mood ? (
            <h1
              id="hero-title"
              data-hero-text
              className="mt-4 font-display text-[clamp(2.75rem,4.6vw,6.25rem)] leading-[0.92] font-medium tracking-[0.01em] text-balance uppercase lg:mt-6"
            >
              {scene.headline.lead}
              <em className="mt-1 block text-[1.08em] tracking-normal text-hero-accent normal-case lg:mt-2">
                {scene.headline.accent}
              </em>
            </h1>
          ) : (
            /* Signature, after the reference: a title-case serif headline with
               the accent word inline, in rose. */
            <h1
              id="hero-title"
              data-hero-text
              className="sig-title mt-3 font-display text-[clamp(3.15rem,7vw,8.5rem)] leading-[0.98] font-semibold tracking-[-0.01em] text-balance lg:mt-5"
            >
              {scene.headline.lead}{" "}
              <span className="text-hero-accent">{scene.headline.accent}</span>
            </h1>
          )}
          <p
            data-hero-text
            className={
              mood
                ? "mt-4 max-w-[30ch] text-base leading-relaxed text-hero-muted lg:mt-6 lg:text-lg"
                : "sig-line mt-4 max-w-[22ch] font-display text-[clamp(1.35rem,2vw,2.1rem)] leading-snug font-semibold text-hero-fg lg:mt-6"
            }
          >
            {scene.line}
          </p>
          <div
            data-hero-text
            className={
              mood
                ? "mt-5 flex flex-col items-start gap-4 lg:mt-7"
                : "sig-ctas mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 lg:mt-9"
            }
          >
            {mood && (
              <a
                href="#bouquets"
                className="group/cta inline-flex min-h-11 items-center gap-4 text-xs font-bold tracking-[0.24em] uppercase"
              >
                Send this mood
                <span
                  aria-hidden
                  className="relative h-px w-12 bg-current transition-[width] duration-500 group-hover/cta:w-16"
                >
                  <span className="absolute -top-[3px] right-0 size-[7px] rotate-45 border-t border-r border-current" />
                </span>
              </a>
            )}
            {/* Pill in the scene's ink on the moods; rose-wine on Signature. */}
            <a
              href={SHOP_HREF}
              className={`group/shop inline-flex items-center whitespace-nowrap gap-2.5 rounded-full bg-[var(--hero-cta-bg)] text-[var(--hero-cta-fg)] shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)] transition-transform duration-300 motion-safe:hover:-translate-y-0.5 ${
                mood
                  ? "min-h-12 px-7 text-xs font-bold tracking-[0.24em] uppercase"
                  : "sig-pill min-h-13 px-8 text-sm font-semibold tracking-[0.04em] lg:min-h-14 lg:px-9 lg:text-base"
              }`}
            >
              {mood ? "Shop now" : "Shop the bouquets"}
              <MoveRight
                aria-hidden
                className="size-4 transition-transform duration-300 motion-safe:group-hover/shop:translate-x-1"
              />
            </a>
            {!mood && (
              <button
                type="button"
                onClick={() => userGo(1, 1)}
                className="sig-explore group/cta inline-flex min-h-11 cursor-pointer items-center gap-4 whitespace-nowrap text-xs font-bold tracking-[0.24em] uppercase"
              >
                Explore our moods
                <span
                  aria-hidden
                  className="relative h-px w-12 bg-current transition-[width] duration-500 group-hover/cta:w-16"
                >
                  <span className="absolute -top-[3px] right-0 size-[7px] rotate-45 border-t border-r border-current" />
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Notes (moods only: on Signature the bouquet fills that side) */}
        <dl
          className={`relative z-[4] hidden justify-self-end transition-[opacity,filter] duration-500 lg:col-start-3 lg:row-start-1 lg:block lg:w-full lg:max-w-[15rem] ${closeUp ? "pointer-events-none opacity-55 blur-[5px]" : ""}`}
        >
          {notes?.map(([term, value]) => (
            <div
              key={term}
              data-hero-text
              className="border-t border-current/15 py-4 text-right first:border-t-0 first:pt-0"
            >
              <dt className="text-[0.65rem] font-semibold tracking-[0.24em] text-hero-muted uppercase">
                {term}
              </dt>
              <dd className="mt-1.5 font-display text-lg leading-snug">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <canvas
        ref={frontRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[3] size-full"
      />

      {/* Bottom bar: counter (moods) and Skip (intro) · arrows and indicators · scroll cue.
          Bottom padding leaves room for the trust strip, which tucks 1rem into the hero. */}
      <div className="hero-fg shell absolute inset-x-0 bottom-0 z-[4] flex items-end justify-between gap-4 pb-[calc(2.25rem+var(--tuck))] lg:pb-[calc(2.75rem+var(--tuck))]">
        <div className="flex min-h-11 items-center gap-3">
          {mood ? (
            <p className="font-display text-hero-muted">
              <span className="text-3xl text-hero-fg lg:text-4xl">
                {pad(index)}
              </span>
              <span aria-hidden className="mx-2">
                /
              </span>
              <span className="sr-only">of</span>
              <span className="text-lg">{pad(MOODS.length)}</span>
            </p>
          ) : null}
          {intro && (
            <button
              type="button"
              onClick={() => {
                setIntro(false);
                if (indexRef.current !== 0)
                  window.setTimeout(() => go(0, -1), busyRef.current ? 500 : 0);
              }}
              className="min-h-9 rounded-full px-4 text-[0.65rem] font-semibold tracking-[0.24em] text-hero-muted uppercase ring-1 ring-current/25 transition-colors hover:text-hero-fg"
            >
              Skip
            </button>
          )}
        </div>

        <div
          className="flex items-center gap-1 sm:gap-3 lg:absolute lg:bottom-[calc(2.75rem+var(--tuck))] lg:left-1/2 lg:-translate-x-1/2"
          role="group"
          aria-label="Choose a scene"
        >
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous"
            className="hidden h-11 w-12 place-items-center sm:grid rounded-full transition-transform motion-safe:hover:-translate-x-1"
          >
            <MoveLeft aria-hidden strokeWidth={1.25} className="size-7" />
          </button>
          <ul className="flex items-center">
            {SCENES.map((s, i) => {
              const active = i === index;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    aria-label={i === 0 ? `${s.name} (home)` : s.name}
                    aria-pressed={active}
                    onClick={() => userGo(i, i > indexRef.current ? 1 : -1)}
                    className="group/line grid h-11 place-items-center px-1 sm:px-1.5"
                  >
                    {i === 0 ? (
                      /* Home: a small dot, filled while Signature shows. */
                      <span
                        className="block size-2.5 rounded-full border transition-[background-color,transform] duration-500 group-hover/line:scale-125"
                        style={{
                          backgroundColor: active
                            ? "var(--hero-line)"
                            : "transparent",
                          borderColor: lineColor(active ? 100 : 75),
                        }}
                      />
                    ) : (
                      /* A line per mood; the current one is longer and, while the
                         flip-through waits on it, fills up like a progress bar. */
                      <span
                        className={`relative block h-0.5 overflow-hidden rounded-full shadow-[0_0_3px_rgb(0_0_0/0.2)] transition-[width,background-color] duration-500 ${
                          active ? "w-9 sm:w-14" : "w-5 sm:w-8"
                        }`}
                        style={{ backgroundColor: lineColor(active ? 35 : 45) }}
                      >
                        {active && (
                          <span
                            key={`${index}-${filling}`}
                            className={`absolute inset-0 origin-left rounded-full ${filling ? "animate-[line-fill_var(--flip-ms)_linear_both]" : ""}`}
                            style={{
                              backgroundColor: "var(--hero-line)",
                              // The opening scene is held a little longer.
                              animationDuration: index === 1 ? `${FLIP_MS + OPEN_HOLD_MS}ms` : undefined,
                            }}
                          />
                        )}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next"
            className="hidden h-11 w-12 place-items-center sm:grid rounded-full transition-transform motion-safe:hover:translate-x-1"
          >
            <MoveRight aria-hidden strokeWidth={1.25} className="size-7" />
          </button>
        </div>

        {/* On Signature's large layout the bouquet fills this corner, so the cue steps aside. */}
        <a
          href="#discover"
          className={`group/scroll hidden items-center gap-3 text-[0.65rem] font-semibold tracking-[0.28em] text-hero-muted uppercase transition-colors hover:text-hero-fg ${mood ? "md:flex" : ""}`}
        >
          Scroll to bloom
          <span
            aria-hidden
            className="relative h-10 w-px overflow-hidden bg-current/25"
          >
            <span className="absolute inset-x-0 top-0 h-1/2 bg-current motion-safe:animate-[scroll-cue_2.2s_ease-in-out_infinite]" />
          </span>
        </a>
      </div>

      {mood && (
        <CloseUpSheet
          closeUp={CLOSE_UPS[mood.id]}
          open={closeUp}
          product={PRODUCT[mood.id]}
          onClose={() => setCloseUp(false)}
        />
      )}

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </section>
  );
}
