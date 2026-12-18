import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HERO_ASSETS } from "@/lib/hero-assets";

export function About() {
  const peony = HERO_ASSETS["peony-dreams"].bouquet;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="grid items-center gap-10 py-14 md:grid-cols-[0.9fr_1fr] md:py-16 lg:gap-16"
    >
      {/* The photo runs to the edge of the screen (full width on phones);
          the text keeps the page gutter.
          PLACEHOLDER: swap for a florist-at-work photo when there is one. */}
      <div
        data-reveal
        className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_55%_42%,#fff_0%,var(--mood-light)_55%,color-mix(in_srgb,var(--mood-mid)_45%,var(--mood-light))_100%)] md:rounded-r-[1.75rem] md:shadow-soft"
      >
        <Image
          data-zoom
          src={peony.src}
          alt="Blush peony bouquet from the Vermillion Blooms studio"
          width={peony.width}
          height={peony.height}
          sizes="(min-width: 768px) 30vw, 70vw"
          className="absolute inset-0 m-auto h-[88%] w-auto object-contain drop-shadow-[0_18px_24px_rgb(90_20_40/0.18)]"
        />
        <div className="absolute right-5 bottom-5 rounded-2xl bg-white/85 px-4 py-3">
          <p className="font-display text-xl leading-none text-mood-ink">Est. 2026</p>
          <p className="mt-1 text-xs font-medium text-fg-muted">Cebu City</p>
        </div>
      </div>

      <div className="px-[clamp(1.25rem,2vw,2rem)] md:pl-0">
        <SectionHeading id="about-title" align="left" before="Rooted in" accent="Cebu" />
        <div data-reveal className="mt-5 max-w-lg space-y-4 leading-relaxed text-fg-muted">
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
          <ButtonLink href="#about" className="mt-7">
            Learn more
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
