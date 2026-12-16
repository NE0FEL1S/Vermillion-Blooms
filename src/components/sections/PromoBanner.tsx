import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

export function PromoBanner() {
  return (
    <section aria-labelledby="promo-title" className="shell py-12">
      <div
        data-reveal
        className="on-deep relative isolate grid overflow-hidden rounded-[2rem] bg-[linear-gradient(115deg,var(--mood-deep)_0%,var(--mood-deep)_40%,var(--mood-ink)_100%)] text-on-deep shadow-lift md:grid-cols-[1.1fr_1fr]"
      >
        <div className="relative z-10 px-8 py-12 md:px-14 md:py-16">
          <h2
            id="promo-title"
            className="font-display text-[2.75rem] font-medium leading-[1] tracking-tight text-balance sm:text-6xl"
          >
            Make Moments <em className="italic text-mood-glow">More Special</em>
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-on-deep-muted">
            Birthdays, anniversaries, or just because. Let a bouquet carry the feeling for you.
          </p>
          <ButtonLink href="#bouquets" variant="light" className="mt-8">
            Shop now
          </ButtonLink>
        </div>

        {/* A big bloom inside a mood-light medallion that bleeds off the edge. */}
        <div className="relative min-h-72 md:min-h-full">
          <div className="absolute top-1/2 left-1/2 isolate aspect-square w-[min(30rem,120%)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-mood-light ring-8 ring-white/10 md:left-[60%]">
            <Image
              data-zoom
              src="/images/bouquets/pink-roses.jpg"
              alt="Close view of a soft pink rose bouquet"
              fill
              sizes="(min-width: 768px) 30rem, 100vw"
              className="object-cover object-[50%_35%] mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
