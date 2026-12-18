"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { LeafSprig } from "@/components/brand/LeafSprig";
import { arrowButtonClass } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HERO_ASSETS } from "@/lib/hero-assets";

/*
 * MOCKUP REVIEWS: invented names and words, for the layout only.
 * Replace with real customer reviews (and photos, with their permission)
 * before launch. The circle shows the bouquet each one "ordered".
 */
const REVIEWS = [
  {
    name: "Andrea V.",
    place: "Lahug, Cebu City",
    text: "The peonies arrived the same afternoon, wrapped so beautifully my mom thought they came from abroad.",
    bouquet: "Peony Dreams",
    image: HERO_ASSETS["peony-dreams"].bouquet.src,
  },
  {
    name: "Joshua T.",
    place: "Mandaue City",
    text: "Ordered red roses for our anniversary by text. Easy, on time, and she hasn't stopped smiling.",
    bouquet: "Eternal Roses",
    image: HERO_ASSETS["eternal-roses"].bouquet.src,
  },
  {
    name: "Bea L.",
    place: "Talamban, Cebu City",
    text: "Sunflowers for my sister's graduation. Fresh, bright, and the ribbon matched her toga sash!",
    bouquet: "Golden Sunshine",
    image: HERO_ASSETS["golden-sunshine"].bouquet.src,
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Rounded wine card, same edges as the banners: heading and controls on the
 * left, one large quote card on the right. Phones stack them, controls last.
 */
export function Reviews() {
  const [i, setI] = useState(0);
  const r = REVIEWS[i];
  const go = (d: 1 | -1) => setI((n) => (n + d + REVIEWS.length) % REVIEWS.length);

  return (
    <section id="reviews" aria-labelledby="reviews-title" aria-roledescription="carousel" className="shell my-10">
      <div className="on-deep relative isolate overflow-hidden rounded-[1.75rem] bg-[radial-gradient(ellipse_50%_80%_at_80%_50%,color-mix(in_srgb,var(--mood-mid)_16%,transparent),transparent_70%),linear-gradient(100deg,var(--mood-deep)_0%,var(--mood-deep)_40%,color-mix(in_srgb,var(--mood-ink)_80%,var(--mood-deep))_100%)] px-6 py-10 text-on-deep shadow-soft sm:px-10 md:py-12 lg:px-14 lg:py-14">
        <LeafSprig className="absolute -top-4 -left-8 -z-10 hidden h-full max-h-72 text-mood-glow opacity-15 md:block" />
        <LeafSprig className="absolute -right-8 -bottom-4 -z-10 hidden h-full max-h-72 -scale-x-100 rotate-180 text-mood-glow opacity-15 md:block" />

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-16 lg:gap-y-8">
          <SectionHeading
            id="reviews-title"
            tone="dark"
            align="left"
            before="What Our"
            accent="Clients"
            after=" Say"
            subtitle="Real words from the people we deliver to."
            className="max-lg:mx-auto max-lg:text-center lg:self-end"
          />

          {/* The quote card: spans both rows on large screens. */}
          <div aria-live="polite" className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <figure
              key={i}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${REVIEWS.length}`}
              className="relative animate-fade-in overflow-hidden rounded-[1.5rem] bg-[#fff7f9] px-6 py-7 text-fg shadow-lift sm:px-9 sm:py-9"
            >
              <Quote aria-hidden strokeWidth={1} className="absolute top-5 right-6 size-16 fill-mood-light text-mood-light sm:size-20" />

              <div aria-label="5 out of 5 stars" role="img" className="relative flex gap-1">
                {Array.from({ length: 5 }, (_, s) => (
                  <Star key={s} aria-hidden className="size-4 fill-[#f2b01e] text-[#f2b01e]" />
                ))}
              </div>
              <blockquote className="relative mt-4 pr-12 font-display text-[1.45rem] leading-[1.3] font-medium text-balance text-fg italic sm:pr-20 sm:text-[1.85rem]">
                &ldquo;{r.text}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-mood-light pt-5">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_40%,#fff_0%,var(--mood-light)_90%)] ring-2 ring-mood-light">
                  <Image src={r.image} alt="" fill sizes="3.5rem" className="object-contain p-1.5" />
                </div>
                <div className="mr-auto">
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-sm text-fg-muted">{r.place}</p>
                </div>
                <p className="rounded-full bg-mood-light px-3.5 py-1.5 text-xs font-semibold text-mood-ink">
                  Ordered: {r.bouquet}
                </p>
              </figcaption>
            </figure>
          </div>

          {/* Controls: under the heading on large screens, under the card on phones. */}
          <div className="flex items-center justify-center gap-5 lg:col-start-1 lg:row-start-2 lg:justify-start lg:self-start">
            <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={arrowButtonClass}>
              <ArrowLeft aria-hidden className="size-5" />
            </button>
            <p className="flex items-baseline gap-1.5 font-display text-on-deep-muted" aria-hidden>
              <span className="text-3xl text-on-deep">{pad(i + 1)}</span>
              <span className="text-lg">/ {pad(REVIEWS.length)}</span>
            </p>
            <button type="button" onClick={() => go(1)} aria-label="Next review" className={arrowButtonClass}>
              <ArrowRight aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
