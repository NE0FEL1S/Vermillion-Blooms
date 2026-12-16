"use client";

import Image from "next/image";
import { useMood } from "@/components/providers/MoodProvider";
import { ButtonLink } from "@/components/ui/Button";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";

/** "Found your mood?" — the one spot below the hero that follows the hero's photo. */
export function MoodCta() {
  const { mood } = useMood();
  return (
    <section id="discover" aria-labelledby="mood-cta-title" className="shell relative z-10 pt-10 md:pt-14">
      <div
        data-reveal
        className="flex flex-col items-center gap-6 rounded-[2rem] bg-white p-6 text-center shadow-soft ring-1 ring-line md:p-8 lg:flex-row lg:text-left"
      >
        {/* The circle keeps the current mood's own colours. */}
        <div data-mood={mood.id} className="relative isolate size-24 shrink-0 overflow-hidden rounded-full bg-mood-light ring-4 ring-tint">
          {mood.image ? (
            <Image
              key={mood.id}
              src={mood.image}
              alt=""
              fill
              sizes="6rem"
              className="animate-fade-in object-cover object-top mix-blend-multiply"
            />
          ) : (
            <PhotoPlaceholder key={mood.id} label="" />
          )}
        </div>
        <div className="flex-1">
          <h2 id="mood-cta-title" className="font-display text-4xl font-medium leading-tight text-fg">
            Found your <em className="italic text-mood-ink">mood</em>?
          </h2>
          <p className="mt-1 text-fg-muted">
            <span className="font-semibold text-fg">{mood.name}</span> — {mood.line} Take it home today, or mix your own.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="#bouquets">Shop {mood.name}</ButtonLink>
          <ButtonLink href="#build" variant="outline" arrow={false}>
            Build your own
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
