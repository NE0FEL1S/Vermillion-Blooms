import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Rounded pink card with space before the footer: copy on the left, our roses
 * and gift box cut-out resting on the card's bottom edge at the right.
 * On phones the photo sits below the copy.
 */
export function BringBeautyHome() {
  return (
    <section aria-labelledby="home-cta-title" className="shell pt-2 pb-14 md:pb-16">
      <div
        data-reveal
        className="relative isolate flex flex-col overflow-hidden rounded-[1.75rem] bg-[radial-gradient(ellipse_55%_80%_at_28%_45%,#fde2ea_0%,transparent_70%),linear-gradient(100deg,#f2bccb_0%,#f8d0db_50%,#f5c2cf_100%)] shadow-soft ring-1 ring-mood-mid/40 md:min-h-[19rem] md:justify-center lg:min-h-[21rem]"
      >
        <div className="px-6 pt-8 sm:px-10 md:py-12 lg:px-14">
          <h2 id="home-cta-title" className="font-display text-[2.4rem] leading-[1.02] font-medium tracking-tight text-fg sm:text-[3.25rem]">
            Bring Beauty <em className="italic text-mood-ink">Home</em>
          </h2>
          <p className="mt-3 max-w-xs leading-relaxed text-fg-muted">Order today and make someone in Cebu smile.</p>
          <ButtonLink href="#bouquets" variant="deep" className="mt-6">
            Shop Now
          </ButtonLink>
        </div>
        <div className="relative mx-auto mt-4 aspect-[1164/704] w-[88%] max-w-md md:absolute md:top-6 md:right-8 md:bottom-0 md:mx-0 md:mt-0 md:aspect-auto md:w-[52%] md:max-w-none lg:right-14">
          <Image
            data-zoom
            src="/images/sections/beauty-home.webp"
            alt="Pink roses beside a pink gift box tied with a satin bow"
            fill
            sizes="(min-width: 768px) 52vw, 88vw"
            className="object-contain object-bottom md:object-right-bottom"
          />
        </div>
      </div>
    </section>
  );
}
