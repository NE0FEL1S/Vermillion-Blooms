import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* PLACEHOLDER posts (titles only, articles to come). Photos: our own bouquet cut-outs, see scripts/build-section-assets.mjs. */
const POSTS = [
  { title: "Keeping your bouquet fresh in Cebu heat", image: "/images/sections/journal-bouquet-1.webp", alt: "Hand-tied bouquet of pink roses and wax flowers" },
  { title: "Gift by mood, not just by occasion", image: "/images/sections/journal-bouquet-2.webp", alt: "Pink rose bouquet tied with twine" },
  { title: "Choosing flowers for a Cebuano wedding", image: "/images/sections/journal-bouquet-3.webp", alt: "Soft peach and blush rose bouquet" },
  { title: "Eighteen roses: debut flowers, reimagined", image: "/images/sections/journal-bouquet-4.webp", alt: "Pink roses and wax flowers, freshly tied" },
];

export function Journal() {
  return (
    <section id="journal" aria-labelledby="journal-title" className="py-14 md:py-16">
      <SectionHeading id="journal-title" before="From Our" accent="Journal" subtitle="Flower care tips, gifting ideas and stories from the studio." />
      {/* Four cards across, the same outer edges as the Bring Beauty Home card below; two across on phones and tablets. */}
      <ul className="shell mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-8">
        {POSTS.map((post) => (
          <li key={post.title} data-reveal>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-[#fff3f6] shadow-soft ring-1 ring-mood-mid/40 transition-shadow duration-500 hover:shadow-lift">
              {/* The cut-out sits on a rose-pink glow, the Bring Beauty Home pinks. */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#fde6ed_0%,#f6c6d2_85%)]">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(min-width: 1024px) 24vw, 46vw"
                  className="object-contain px-3 pt-2.5 pb-0.5 transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col px-3.5 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5">
                <h3 className="text-sm leading-snug font-semibold text-balance text-fg sm:text-base">
                  {/* Stretched link: the whole card is clickable, one tab stop. */}
                  <a href="#journal" className="after:absolute after:inset-0 focus-visible:outline-none">
                    {post.title}
                  </a>
                </h3>
                <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-mood-ink sm:text-sm">
                  Read More
                  <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
                </span>
              </div>
              {/* Focus ring for the stretched link, drawn on the card. */}
              <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.25rem] ring-mood-ink group-has-[a:focus-visible]:ring-2" />
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
