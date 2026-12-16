import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

export function BringBeautyHome() {
  return (
    <section aria-labelledby="home-cta-title" className="shell py-8">
      <div
        data-reveal
        className="relative isolate grid overflow-hidden rounded-[2rem] bg-[linear-gradient(100deg,var(--tint)_0%,var(--mood-light)_100%)] ring-1 ring-line md:grid-cols-[1.2fr_1fr]"
      >
        <div className="px-8 py-12 md:px-14 md:py-16">
          <h2 id="home-cta-title" className="font-display text-[2.75rem] font-medium leading-[1] tracking-tight text-fg sm:text-6xl">
            Bring Beauty <em className="italic text-mood-ink">Home</em>
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-fg-muted">Order today and make someone in Cebu smile.</p>
          <ButtonLink href="#bouquets" className="mt-8">
            Shop now
          </ButtonLink>
        </div>
        {/* PLACEHOLDER: swap for a flowers-with-gift-box photo. */}
        <div className="relative min-h-64">
          <Image
            data-zoom
            src="/images/bouquets/red-roses.jpg"
            alt="Red rose bouquet tied with a satin ribbon"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover object-[50%_30%] mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent,black_35%)] md:[mask-image:linear-gradient(to_right,transparent,black_40%)]"
          />
        </div>
      </div>
    </section>
  );
}
