"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useMood } from "@/components/providers/MoodProvider";
import { ButtonLink } from "@/components/ui/Button";
import { arrowButtonClass } from "@/components/ui/Carousel";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { MOODS } from "@/lib/moods";

/**
 * TEMPORARY hero. It exists so the sections below can be built and checked in
 * every mood. The real petal-storm hero replaces this file; it only needs to
 * call useMood().setMood / next / prev.
 */
export function HeroStub() {
  const { mood, index, total, setMood, next, prev } = useMood();
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_75%_40%,var(--mood-light),var(--surface)_65%)]"
    >
      <div className="shell grid min-h-[min(46rem,calc(100svh-7rem))] grid-cols-1 items-center gap-8 py-12 md:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-fg-muted ring-1 ring-line">
            Temporary hero · mood preview
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-mood-ink">
            {pad(index + 1)} — {mood.name}
          </p>
          <h1
            id="hero-title"
            className="mt-4 font-display text-5xl font-medium leading-[1] tracking-tight text-fg text-balance sm:text-6xl lg:text-7xl"
          >
            {mood.tagline.split(" ").slice(0, -1).join(" ")}{" "}
            <em className="italic text-mood-ink">{mood.tagline.split(" ").at(-1)}</em>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-fg-muted">
            Hand-tied bouquets for every feeling, delivered fresh across Cebu.
          </p>
          <ButtonLink href="#bouquets" className="mt-8">
            Shop the collection
          </ButtonLink>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3" role="group" aria-label="Choose a mood">
            <button type="button" className={arrowButtonClass} aria-label="Previous mood" onClick={prev}>
              <ArrowLeft aria-hidden className="size-5" />
            </button>
            <ul className="flex gap-0.5 sm:gap-2">
              {MOODS.map((m, i) => (
                <li key={m.id}>
                  <button
                    type="button"
                    aria-label={m.name}
                    aria-pressed={i === index}
                    onClick={() => setMood(m.id)}
                    className="grid size-6 place-items-center rounded-full"
                  >
                    <span
                      className={`block rounded-full bg-mood-ink transition-all duration-500 ${
                        i === index ? "h-2.5 w-6" : "size-2.5 opacity-30"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className={arrowButtonClass} aria-label="Next mood" onClick={next}>
              <ArrowRight aria-hidden className="size-5" />
            </button>
            <p className="ml-1 font-display text-lg text-fg-muted" aria-live="polite">
              <span className="sr-only">Mood </span>
              {pad(index + 1)} <span aria-hidden>/</span>
              <span className="sr-only">of</span> {pad(total)}
              <span className="sr-only">: {mood.name}</span>
            </p>
          </div>
        </div>

        <div className="relative isolate mx-auto aspect-[3/4] w-full max-w-md">
          <div className="absolute inset-[6%] -z-10 rounded-full bg-mood-light blur-2xl" />
          <div className="relative isolate size-full overflow-hidden rounded-[2.5rem] bg-tint shadow-lift">
            {mood.image ? (
              <Image
                key={mood.id}
                src={mood.image}
                alt={mood.imageAlt}
                fill
                preload={index === 0}
                loading={index === 0 ? "eager" : undefined}
                fetchPriority={index === 0 ? "high" : undefined}
                sizes="(min-width: 768px) 28rem, 90vw"
                className="animate-fade-in object-cover mix-blend-multiply"
              />
            ) : (
              <PhotoPlaceholder key={mood.id} label={mood.imageAlt} className="animate-fade-in" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
