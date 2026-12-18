import Image from "next/image";
import { ArrowRight } from "lucide-react";

/**
 * Rounded wine card, same edges as Bring Beauty Home: copy on the left, our
 * pink rose photo filling the right two-thirds, its left edge fading softly
 * into the wine so the flowers reach in toward the words. The copy scales with
 * the card's width, so a wide screen doesn't leave an empty middle.
 */
export function PromoBanner() {
  return (
    <section aria-labelledby="promo-title" className="shell my-10">
      <div
        data-reveal
        className="on-deep relative isolate overflow-hidden rounded-[1.75rem] bg-[radial-gradient(ellipse_45%_90%_at_78%_50%,color-mix(in_srgb,var(--mood-mid)_22%,transparent),transparent_70%),linear-gradient(100deg,var(--mood-deep)_0%,var(--mood-deep)_38%,color-mix(in_srgb,var(--mood-ink)_80%,var(--mood-deep))_100%)] text-on-deep shadow-soft"
      >
        <div className="absolute inset-y-0 right-0 -z-10 w-[72%] md:w-[66%]">
          <Image
            data-zoom
            src="/images/sections/moments-rose.webp"
            alt="Close view of a pink rose with baby's breath"
            fill
            sizes="(min-width: 768px) 66vw, 100vw"
            className="object-cover object-[30%_40%] opacity-45 [mask-image:linear-gradient(to_right,transparent,black_55%)] md:object-[42%_45%] md:opacity-100 md:[mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.6)_20%,black_40%)]"
          />
        </div>
        <div className="px-6 py-10 sm:px-10 md:py-[clamp(3rem,3.2vw,4.25rem)] lg:px-[clamp(3.5rem,4.4vw,6rem)]">
          <h2
            id="promo-title"
            className="max-w-[13ch] font-display text-[2.4rem] leading-[1.02] font-medium tracking-tight text-balance sm:text-[3.25rem] md:text-[clamp(3rem,4.3vw,5.5rem)]"
          >
            Make Moments More Special
          </h2>
          <p className="mt-3 max-w-xs leading-relaxed text-on-deep-muted md:mt-[clamp(0.75rem,1vw,1.25rem)] md:max-w-[26ch] md:text-[clamp(1.05rem,1.25vw,1.5rem)] md:leading-snug">With our hand-tied arrangements, made for the moment.</p>
          <a
            href="#bouquets"
            className="group/btn mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-mood-glow px-6 text-sm font-semibold md:mt-[clamp(1.5rem,1.8vw,2.25rem)] lg:min-h-[clamp(3rem,3vw,3.75rem)] lg:px-[clamp(1.75rem,2vw,2.5rem)] lg:text-[clamp(0.9rem,1vw,1.15rem)] text-mood-deep transition-colors duration-300 hover:bg-white"
          >
            Shop Now
            <ArrowRight aria-hidden className="size-4 transition-transform duration-300 motion-safe:group-hover/btn:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
