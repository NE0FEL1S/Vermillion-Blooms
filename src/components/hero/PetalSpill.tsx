"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMood } from "@/components/providers/MoodProvider";
import { SCENE_ASSETS } from "@/lib/hero-assets";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * A few petals per spill, placed by hand (no randomness, so the prerendered
 * HTML matches). x: % across the page; y: start, in svh above the hero's
 * bottom; size in px; fall in svh; drift in px; spin in degrees.
 */
const PETALS = [
  { x: 6, y: 22, size: 30, fall: 62, drift: 50, spin: 160, sprite: 0, phone: true },
  { x: 17, y: 9, size: 22, fall: 70, drift: -40, spin: -210, sprite: 3, phone: false },
  { x: 29, y: 30, size: 36, fall: 58, drift: 70, spin: 120, sprite: 5, phone: true },
  { x: 44, y: 14, size: 24, fall: 74, drift: -60, spin: 230, sprite: 7, phone: false },
  { x: 57, y: 26, size: 32, fall: 64, drift: 40, spin: -150, sprite: 1, phone: true },
  { x: 69, y: 6, size: 20, fall: 78, drift: -30, spin: 190, sprite: 9, phone: false },
  { x: 80, y: 20, size: 34, fall: 60, drift: -70, spin: -120, sprite: 4, phone: true },
  { x: 92, y: 12, size: 26, fall: 72, drift: 30, spin: 210, sprite: 8, phone: false },
];

/**
 * "Scroll to bloom": as the visitor scrolls out of the hero, a handful of the
 * current scene's petals drift down past the trust strip and fade before the
 * first section. Scrubbed to the scroll, decorative only, and off entirely
 * when the visitor prefers reduced motion.
 */
export function PetalSpill() {
  const { scene } = useMood();
  const { src, rects } = SCENE_ASSETS[scene.id].petals;
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const hero = document.getElementById("top");
        if (!hero) return;
        const els = gsap.utils.toArray<HTMLElement>("[data-spill]");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: hero, start: "bottom bottom", end: "bottom 15%", scrub: 0.6 },
        });
        els.forEach((el, i) => {
          const p = PETALS[i];
          const fall = (window.innerHeight * p.fall) / 100;
          tl.fromTo(el, { y: 0, x: 0, rotation: 0 }, { y: fall, x: p.drift, rotation: p.spin, duration: 1 }, 0)
            .fromTo(el, { autoAlpha: 0 }, { autoAlpha: 0.95, duration: 0.18 }, 0.02 * i)
            .to(el, { autoAlpha: 0, duration: 0.28 }, 0.68);
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className="pointer-events-none relative z-20 h-0 overflow-x-clip">
      {PETALS.map((p, i) => {
        const [rx, ry, rw, rh] = rects[p.sprite % rects.length];
        const scale = p.size / Math.max(rw, rh);
        return (
          <div
            key={i}
            data-spill
            className={`invisible absolute opacity-0 ${p.phone ? "" : "max-sm:hidden"}`}
            style={{ left: `${p.x}%`, top: `${-p.y}svh`, width: rw * scale, height: rh * scale }}
          >
            {/* One petal cut from the scene's petal atlas. */}
            <div className="origin-top-left overflow-hidden" style={{ width: rw, height: rh, transform: `scale(${scale})` }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- a sprite: the atlas at natural size, offset */}
              <img src={src} alt="" draggable={false} className="max-w-none" style={{ marginLeft: -rx, marginTop: -ry }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
