import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell grid items-center gap-12 py-24 md:grid-cols-2 lg:gap-20">
      {/* PLACEHOLDER photo: replace with a florist-at-work portrait (4:5). */}
      <div data-reveal className="relative isolate aspect-[4/5] max-h-[46rem] w-full overflow-hidden rounded-[2rem] bg-tint shadow-lift">
        <Image
          data-zoom
          src="/images/bouquets/white-lilies.jpg"
          alt="White lily bouquet from the Vermillion Blooms studio"
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover mix-blend-multiply"
        />
        <div className="absolute bottom-5 left-5 rounded-2xl bg-white/85 px-4 py-3 backdrop-blur-sm">
          <p className="font-display text-2xl leading-none text-mood-ink">Est. 2026</p>
          <p className="mt-1 text-xs font-medium text-fg-muted">Cebu City</p>
        </div>
      </div>

      <div>
        <SectionHeading
          id="about-title"
          align="left"
          eyebrow="Our story"
          before="Rooted in"
          accent="Cebu"
        />
        <div data-reveal className="mt-6 max-w-lg space-y-4 leading-relaxed text-fg-muted">
          <p>
            Vermillion Blooms started with a simple belief: flowers should say what words can&rsquo;t. Every bouquet
            begins with a feeling (love, comfort, joy, calm) and we build the blooms, colours and wrapping around it.
          </p>
          <p>
            Our florists hand-tie each order in our Cebu City studio and deliver it fresh, so the moment it arrives feels
            exactly the way you meant it.
          </p>
        </div>
        <div data-reveal>
          <ButtonLink href="#about" className="mt-8">
            Learn more
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
