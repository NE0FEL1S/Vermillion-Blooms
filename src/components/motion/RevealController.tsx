"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * One controller for every subtle entrance on the page:
 *   [data-reveal]  rises 24px and fades in, staggered per batch
 *   [data-zoom]    settles from 1.08 → 1 scale
 * Nothing is hidden by CSS, so content is visible without JS, and nothing
 * moves at all when the visitor prefers reduced motion.
 */
export function RevealController() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Skip anything already on screen at load so it never blinks out.
      const offscreen = (el: Element) => !ScrollTrigger.isInViewport(el, 0.05);

      const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]").filter(offscreen);
      gsap.set(reveals, { autoAlpha: 0, y: 24 });
      ScrollTrigger.batch(reveals, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
            overwrite: true,
          }),
      });

      gsap.utils
        .toArray<HTMLElement>("[data-zoom]")
        .filter(offscreen)
        .forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 1.08 },
            {
              scale: 1,
              duration: 1.6,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });
    });

    return () => mm.revert();
  });

  return null;
}
