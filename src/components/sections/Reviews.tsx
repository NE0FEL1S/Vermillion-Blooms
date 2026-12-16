import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { LeafSprig } from "@/components/brand/LeafSprig";
import { ButtonLink } from "@/components/ui/Button";
import { arrowButtonClass } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Carousel layout with an honest empty state: no invented reviews, names or faces.
 * When real reviews exist, render them in <Carousel> in place of the empty card.
 */
export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="on-deep relative isolate overflow-hidden bg-mood-deep py-20 text-on-deep md:py-24"
    >
      <LeafSprig className="absolute top-0 -left-6 -z-10 hidden h-full max-h-80 text-mood-glow opacity-20 md:block" />
      <LeafSprig className="absolute -right-6 bottom-0 -z-10 hidden h-full max-h-80 -scale-x-100 rotate-180 text-mood-glow opacity-20 md:block" />

      <div className="shell">
        <SectionHeading
          id="reviews-title"
          tone="dark"
          before="What Our"
          accent="Clients"
          after=" Say"
          subtitle="Real words from the people we deliver to."
        />

        <div data-reveal className="mt-12 flex items-center justify-center gap-3 md:gap-8">
          <button type="button" disabled aria-label="Previous review" className={`${arrowButtonClass} hidden sm:grid`}>
            <ArrowLeft aria-hidden className="size-5" />
          </button>

          <div className="w-full max-w-xl rounded-[1.75rem] bg-surface px-6 py-10 text-center text-fg shadow-lift md:px-12">
            <Quote aria-hidden strokeWidth={1.25} className="mx-auto size-10 text-mood-ink" />
            <h3 className="mt-4 font-display text-3xl font-medium">No reviews yet</h3>
            <p className="mx-auto mt-2 max-w-sm leading-relaxed text-fg-muted">
              Your story could be the first to bloom here. Real reviews from our customers will appear in this space.
            </p>
            <ButtonLink href="#bouquets" variant="outline" className="mt-6">
              Send the first bouquet
            </ButtonLink>
          </div>

          <button type="button" disabled aria-label="Next review" className={`${arrowButtonClass} hidden sm:grid`}>
            <ArrowRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
